import { Router } from "express";
import { fightService } from "../services/fightService.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";

const router = Router();

router.get(
  "/",
  (req, res, next) => {
    try {
      const history = fightService.getFightHistory();
      res.data = history;
    } catch (err) {
      res.err = err;
    }
    next();
  },
  responseMiddleware
);

router.post(
  "/",
  (req, res, next) => {
    try {
      const newFight = fightService.createFight(req.body);
      res.data = newFight;
    } catch (err) {
      res.err = { status: 400, message: err.message };
    }
    next();
  },
  responseMiddleware
);

export { router };
