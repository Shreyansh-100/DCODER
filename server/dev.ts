import { createServer } from "node:http";
import { handleChat, type ChatEnv, type RateLimiter } from "./chat";
// Local development only. Production uses Cloudflare's bound rate limiters.
function localLimiter(limit: number): RateLimiter {
  const counts = new Map<string, { count: number; until: number }>();
  return {
    async limit({ key }) {
      const now = Date.now();
      for (const [k, v] of counts) if (v.until < now) counts.delete(k);
      const record = counts.get(key) ?? { count: 0, until: now + 60000 };
      record.count++;
      counts.set(key, record);
      return { success: record.count <= limit };
    },
  };
}
const env: ChatEnv = {
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  GEMINI_MODEL: process.env.GEMINI_MODEL,
  CHAT_ENABLED: process.env.CHAT_ENABLED ?? "false",
  CHAT_RATE_LIMIT: localLimiter(6),
  SITE_RATE_LIMIT: localLimiter(60),
};
const server = createServer(async (req, res) => {
  if (req.url !== "/api/chat") {
    res.writeHead(404);
    res.end();
    return;
  }
  const abort = new AbortController();
  req.once("aborted", () => abort.abort());
  res.once("close", () => {
    if (!res.writableEnded) abort.abort();
  });
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      req.on("data", (chunk) => controller.enqueue(new Uint8Array(chunk)));
      req.once("end", () => controller.close());
      req.once("error", (e) => controller.error(e));
    },
  });
  const request = new Request(`http://${req.headers.host}${req.url}`, {
    method: req.method,
    headers: req.headers as HeadersInit,
    ...(req.method !== "GET" && req.method !== "HEAD"
      ? { body, duplex: "half" }
      : {}),
    signal: abort.signal,
  } as RequestInit);
  try {
    const response = await handleChat(request, env);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) {
      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
    }
    res.end();
  } catch {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
});
server.listen(8787, "127.0.0.1", () =>
  console.log("Local chat endpoint: http://127.0.0.1:8787/api/chat"),
);
