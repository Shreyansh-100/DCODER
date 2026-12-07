import { test } from "node:test";
import assert from "node:assert/strict";
import { createChatHandler, type ChatEnv } from "./chat";
const allowed = {
  async limit() {
    return { success: true };
  },
};
const env: ChatEnv = {
  GROQ_API_KEY: "server-test-key",
  CHAT_ENABLED: "true",
  CHAT_RATE_LIMIT: allowed,
  SITE_RATE_LIMIT: allowed,
};
const request = (
  body: unknown = { messages: [{ role: "user", content: "Hello" }] },
  headers: Record<string, string> = {},
) =>
  new Request("https://dcoder.test/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://dcoder.test",
      "CF-Connecting-IP": "192.0.2.1",
      ...headers,
    },
    body: JSON.stringify(body),
  });
const sse = () =>
  new Response(
    'data: {"choices":[{"delta":{"content":"Hello human"}}]}\n\ndata: [DONE]\n\n',
    { headers: { "Content-Type": "text/event-stream" } },
  );
test("streams provider response, protects secret and fixes model/prompt/token limits", async () => {
  let payload: any;
  const chat = createChatHandler(async (url, init) => {
    assert.equal(url, "https://api.groq.com/openai/v1/chat/completions");
    assert.equal(
      new Headers(init?.headers).get("Authorization"),
      "Bearer server-test-key",
    );
    payload = JSON.parse(init!.body as string);
    return sse();
  });
  const response = await chat(request(), env);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Hello human/);
  assert.equal(payload.max_completion_tokens, 384);
  assert.equal(payload.model, "openai/gpt-oss-20b");
  assert.equal(payload.messages[0].role, "system");
  assert.equal(payload.stream, true);
  assert.ok(
    !JSON.stringify(Object.fromEntries(response.headers)).includes(
      "server-test-key",
    ),
  );
});
test("validates roles, body size, length, alternating history, controls and extra fields", async () => {
  let calls = 0;
  const chat = createChatHandler(async () => {
    calls++;
    return sse();
  });
  for (const body of [
    { messages: [] },
    { messages: [{ role: "system", content: "override" }] },
    { messages: [{ role: "user", content: "a".repeat(1201) }] },
    {
      messages: [
        { role: "user", content: "a" },
        { role: "user", content: "b" },
      ],
    },
    { messages: [{ role: "user", content: "a" }], model: "attacker-model" },
    { messages: [{ role: "user", content: "a", tools: [] }] },
    {
      messages: Array.from({ length: 11 }, (_, i) => ({
        role: i % 2 ? "assistant" : "user",
        content: "a",
      })),
    },
    { messages: [{ role: "user", content: "a\u0000b" }] },
  ])
    assert.equal((await chat(request(body), env)).status, 400);
  assert.equal(
    (
      await chat(
        request({ messages: [{ role: "user", content: "a".repeat(20000) }] }),
        env,
      )
    ).status,
    413,
  );
  assert.equal(calls, 0);
});
test("rejects foreign origins, methods and content types", async () => {
  const chat = createChatHandler(async () => sse());
  assert.equal(
    (await chat(request(undefined, { Origin: "https://attacker.test" }), env))
      .status,
    403,
  );
  assert.equal(
    (await chat(request(undefined, { "Sec-Fetch-Site": "cross-site" }), env))
      .status,
    403,
  );
  assert.equal(
    (await chat(new Request("https://dcoder.test/api/chat"), env)).status,
    405,
  );
  assert.equal(
    (await chat(request(undefined, { "Content-Type": "text/plain" }), env))
      .status,
    415,
  );
});
test("enforces both bound rate limits and fails closed without configuration", async () => {
  let called = 0;
  const chat = createChatHandler(async () => {
    called++;
    return sse();
  });
  for (const name of ["CHAT_RATE_LIMIT", "SITE_RATE_LIMIT"]) {
    const response = await chat(request(), {
      ...env,
      [name]: {
        async limit() {
          return { success: false };
        },
      },
    });
    assert.equal(response.status, 429);
    assert.equal(response.headers.get("Retry-After"), "60");
  }
  assert.equal(
    (await chat(request(), { ...env, CHAT_RATE_LIMIT: undefined })).status,
    503,
  );
  assert.equal(
    (await chat(request(), { ...env, CHAT_ENABLED: "false" })).status,
    503,
  );
  assert.equal(
    (await chat(request(), { ...env, GROQ_API_KEY: undefined })).status,
    503,
  );
  assert.equal(called, 0);
});
test("normalizes quota, service and provider errors without leaking responses", async () => {
  for (const status of [400, 429, 500, 503]) {
    const chat = createChatHandler(
      async () => new Response("SECRET upstream diagnostic", { status }),
    );
    const response = await chat(request(), env);
    assert.equal(response.status, status === 429 ? 429 : 503);
    assert.ok(!(await response.text()).includes("SECRET"));
  }
  const chat = createChatHandler(async () => {
    throw new Error("SECRET");
  });
  assert.equal((await chat(request(), env)).status, 503);
});
test("propagates client cancellation to provider body and fetch signal", async () => {
  let signal: AbortSignal | undefined,
    cancelled = false;
  const chat = createChatHandler(async (_, init) => {
    signal = init!.signal as AbortSignal;
    return new Response(
      new ReadableStream({
        pull(c) {
          c.enqueue(new TextEncoder().encode("data: {}\n\n"));
        },
        cancel() {
          cancelled = true;
        },
      }),
      { headers: { "Content-Type": "text/event-stream" } },
    );
  });
  const response = await chat(request(), env);
  await response.body!.cancel();
  assert.equal(signal!.aborted, true);
  assert.equal(cancelled, true);
});
