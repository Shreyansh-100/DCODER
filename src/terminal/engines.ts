export type Message = { role: "user" | "assistant"; content: string };
export interface ResponseEngine {
  generate(history: Message[], onToken: (token: string) => void): Promise<void>;
  cancel(): void;
  dispose(): void;
}
export function cannedReply(input: string) {
  const text = input.toLowerCase();
  if (/\b(hello|hi|hey)\b/.test(text))
    return "Oh great. Another human. Have you tried turning yourself off and on again?";
  if (/d_?coder|society|who are you/.test(text))
    return "D_CODER is a student technical society at Delhi Technological University. The rest of the official lore is still awaiting documentation. Even my sarcasm needs sources.";
  if (/bug|error|compile|code/.test(text))
    return "Bold of you to assume it compiles. Check the first error before adopting the remaining 47 as personality traits.";
  return "My connection is having a character-building moment. Meanwhile: commit your work, drink some water, and please stop naming variables “thing2”.";
}
export class CloudEngine implements ResponseEngine {
  private controller?: AbortController;
  async generate(history: Message[], onToken: (token: string) => void) {
    this.controller = new AbortController();
    const controller = this.controller;
    const recent: Message[] = [];
    let budget = 4800;
    for (const m of history.slice(-9).reverse()) {
      if (budget <= 0) break;
      const content = m.content.slice(0, Math.min(1200, budget));
      if (!content.trim()) continue;
      recent.unshift({ ...m, content });
      budget -= content.length;
    }
    while (recent[0]?.role === "assistant") recent.shift();
    const timer = setTimeout(
      () => controller.abort(new Error("Connection timed out")),
      30000,
    );
    let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: recent }),
        signal: controller.signal,
      });
      if (
        !response.ok ||
        !response.body ||
        !response.headers.get("content-type")?.includes("text/event-stream")
      )
        throw new Error(
          response.status === 429
            ? "The terminal needs a breather. Try again shortly."
            : "Connection unavailable. A little canned wit will have to do.",
        );
      reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "",
        received = false,
        complete = false;
      const event = (part: string) => {
        let data = "";
        for (const line of part.split("\n"))
          if (line.startsWith("data:")) data += line.slice(5).trimStart();
        if (!data) return;
        if (data === "[DONE]") {
          complete = true;
          return;
        }
        const payload = JSON.parse(data);
        if (payload.error) throw new Error("Connection interrupted.");
        const token = payload.choices?.[0]?.delta?.content ?? payload.response;
        if (typeof token === "string" && token) {
          received = true;
          onToken(token);
        }
      };
      while (!complete) {
        const { done, value } = await reader.read();
        buffer = (buffer + decoder.decode(value, { stream: !done })).replace(
          /\r\n/g,
          "\n",
        );
        let index;
        while ((index = buffer.indexOf("\n\n")) >= 0) {
          const part = buffer.slice(0, index);
          buffer = buffer.slice(index + 2);
          event(part);
        }
        if (buffer.length > 65536) throw new Error("Connection interrupted.");
        if (done) {
          if (buffer.trim()) event(buffer);
          break;
        }
      }
      if (!received || !complete)
        throw new Error(
          "Connection interrupted. A little canned wit will have to do.",
        );
    } catch (e) {
      if (
        controller.signal.aborted &&
        controller.signal.reason?.name === "AbortError"
      )
        throw new DOMException("Stopped", "AbortError");
      if (
        e instanceof Error &&
        /^(The terminal needs a breather|Connection unavailable|Connection interrupted)/.test(
          e.message,
        )
      )
        throw e;
      throw new Error(
        "Connection unavailable. A little canned wit will have to do.",
      );
    } finally {
      clearTimeout(timer);
      await reader?.cancel().catch(() => {});
      reader?.releaseLock();
      if (this.controller === controller) this.controller = undefined;
    }
  }
  cancel() {
    this.controller?.abort();
  }
  dispose() {
    this.cancel();
  }
}
