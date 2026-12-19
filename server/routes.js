import applyHandler from "../api/apply.js";
import gateStatusHandler from "../api/gate/[id].js";
import gateHandler from "../api/gate.js";
import healthHandler from "../api/health.js";
import setupHandler from "../api/setup.js";
import telegramHandler from "../api/telegram.js";
import validateStepHandler from "../api/validate-step.js";

export function registerApiRoutes(app) {
  app.get("/api/health", healthHandler);
  app.post("/api/validate-step", validateStepHandler);
  app.post("/api/apply", applyHandler);
  app.post("/api/gate", gateHandler);
  app.get("/api/gate/:id", (req, res) => {
    gateStatusHandler(
      { ...req, query: { ...req.query, id: req.params.id } },
      res,
    );
  });
  app.post("/api/telegram", telegramHandler);
  app.all("/api/setup", setupHandler);
}
