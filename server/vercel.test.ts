import assert from "node:assert/strict";
import { test } from "node:test";

test("the Vercel adapter streams replies and limits clients separately", async (t) => {
  const savedKey = process.env.GEMINI_API_KEY;
  const savedEnabled = process.env.CHAT_ENABLED;
  t.after(() => {
    if (savedKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = savedKey;
    if (savedEnabled === undefined) delete process.env.CHAT_ENABLED;
    else process.env.CHAT_ENABLED = savedEnabled;
  });
  process.env.GEMINI_API_KEY = "vercel-test-key";
  process.env.CHAT_ENABLED = "true";
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        'data: {"candidates":[{"content":{"parts":[{"text":"A named value."}]},"finishReason":"STOP"}]}\n\n',
        { headers: { "Content-Type": "text/event-stream" } },
      ),
  );

  const { default: app } = await import("../api/chat.js");
  const url = "https://dcoder.example/api/chat";
  const send = (ip: string) =>
    app.fetch(
      new Request(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: new URL(url).origin,
          "x-forwarded-for": ip,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: "What is a variable?" }],
        }),
      }),
    );

  assert.equal((await app.fetch(new Request(url))).status, 405);
  for (let i = 0; i < 6; i++) {
    const response = await send("192.0.2.1");
    assert.equal(response.status, 200);
    assert.match(
      response.headers.get("content-type") ?? "",
      /text\/event-stream/,
    );
    assert.match(await response.text(), /A named value\.[\s\S]*\[DONE\]/);
  }
  assert.equal((await send("192.0.2.1")).status, 429);
  const otherClient = await send("192.0.2.2");
  assert.equal(otherClient.status, 200);
  await otherClient.text();
});
