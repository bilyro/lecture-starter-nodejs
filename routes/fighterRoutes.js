import { Router } from "express";
import { fighterService } from "../services/fighterService.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";
import {
  createFighterValid,
  updateFighterValid,
} from "../middlewares/fighter.validation.middleware.js";

const router = Router();

router.get(
  "/",
  (req, res, next) => {
    try {
      const fighters = fighterService.getFighters();
      res.data = fighters;
    } catch (err) {
      res.err = err;
    }
    next();
  },
  responseMiddleware
);

router.get(
  "/:id",
  (req, res, next) => {
    try {
      const fighter = fighterService.getFighterById(req.params.id);
      if (!fighter) {
        res.err = { status: 404, message: "Fighter not found" };
      } else {
        res.data = fighter;
      }
    } catch (err) {
      res.err = err;
    }
    next();
  },
  responseMiddleware
);

router.post(
  "/",
  createFighterValid,
  (req, res, next) => {
    if (res.err) return next();

    try {
      const newFighter = fighterService.createFighter(req.body);
      res.data = newFighter;
    } catch (err) {
      res.err = { status: 400, message: err.message };
    }
    next();
  },
  responseMiddleware
);

router.patch(
  "/:id",
  updateFighterValid,
  (req, res, next) => {
    if (res.err) return next();

    try {
      const updatedFighter = fighterService.updateFighter(
        req.params.id,
        req.body
      );
      if (!updatedFighter) {
        res.err = { status: 404, message: "Fighter not found" };
      } else {
        res.data = updatedFighter;
      }
    } catch (err) {
      res.err = { status: 400, message: err.message };
    }
    next();
  },
  responseMiddleware
);

router.delete(
  "/:id",
  (req, res, next) => {
    try {
      const deleted = fighterService.deleteFighter(req.params.id);
      if (!deleted) {
        res.err = { status: 404, message: "Fighter not found" };
      } else {
        res.data = deleted;
      }
    } catch (err) {
      res.err = err;
    }
    next();
  },
  responseMiddleware
);

export { router };
