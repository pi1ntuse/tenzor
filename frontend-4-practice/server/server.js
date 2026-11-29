import { todayData, getSlotsByDate } from "./database.js";

const DELAY_MS = 500;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

export function mockApiPlugin() {
  return {
    name: "mock-api-server",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith("/api/")) {
          return next();
        }

        const url = new URL(req.url, "http://localhost");
        const pathname = url.pathname;

        await sleep(DELAY_MS);

        if (req.method === "GET" && pathname === "/api/booking/today") {
          return sendJson(res, 200, todayData);
        }

        if (req.method === "GET" && pathname === "/api/slots") {
          const day = Number(url.searchParams.get("day"));
          const month = Number(url.searchParams.get("month"));
          const year = Number(url.searchParams.get("year"));

          if (!day || Number.isNaN(month) || !year) {
            return sendJson(res, 400, {
              message: "Некорректные параметры даты",
            });
          }

          const slots = getSlotsByDate({ day, month, year });
          return sendJson(res, 200, {
            date: { day, month, year },
            slots,
          });
        }

        return sendJson(res, 404, { message: "Эндпоинт не найден" });
      });
    },
  };
}
