import { handleChat } from "../server/chat.js";
import { createRateLimiter } from "../server/rate-limit.js";

const clientLimit = createRateLimiter(6);
const siteLimit = createRateLimiter(60);

export default {
  fetch(request: Request) {
    const clientIp = request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim();
    return handleChat(
      request,
      {
        GEMINI_API_KEY: process.env.GEMINI_API_KEY,
        GEMINI_MODEL: process.env.GEMINI_MODEL,
        CHAT_ENABLED: process.env.CHAT_ENABLED,
        CHAT_RATE_LIMIT: clientLimit,
        SITE_RATE_LIMIT: siteLimit,
      },
      clientIp,
    );
  },
};
