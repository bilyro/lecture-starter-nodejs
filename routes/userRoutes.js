import { Router } from "express";
import { userService } from "../services/userService.js";
import {
  createUserValid,
  updateUserValid,
} from "../middlewares/user.validation.middleware.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";

const router = Router();

router.get(
  "/",
  (req, res, next) => {
    try {
      const users = userService.getUsers();
      res.data = users;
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
      const user = userService.getUserById(req.params.id);
      if (!user) {
        res.err = { status: 404, message: "User not found" };
      } else {
        res.data = user;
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
  createUserValid,
  (req, res, next) => {
    if (res.err) return next();

    try {
      const newUser = userService.createUser(req.body);
      res.data = newUser;
    } catch (err) {
      res.err = { status: 400, message: err.message };
    }
    next();
  },
  responseMiddleware
);

router.patch(
  "/:id",
  updateUserValid,
  (req, res, next) => {
    if (res.err) return next();

    try {
      const updatedUser = userService.updateUser(req.params.id, req.body);
      if (!updatedUser) {
        res.err = { status: 404, message: "User not found" };
      } else {
        res.data = updatedUser;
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
      const deleted = userService.deleteUser(req.params.id);
      if (!deleted) {
        res.err = { status: 404, message: "User not found" };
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
