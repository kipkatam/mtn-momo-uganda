import express from "express";
import { registerApiRoutes } from "./routes.js";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json({ limit: "1mb" }));

  registerApiRoutes(app);

  app.use(
    express.static(".", {
      extensions: ["html"],
      dotfiles: "ignore",
    }),
  );

  app.use((err, req, res, next) => {
    console.error("[express] request failed:", err);
    if (res.headersSent) return next(err);

    return res.status(500).json({
      ok: false,
      error: err.message || "Server error",
    });
  });

  return app;
}
