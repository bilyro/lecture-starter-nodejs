import { FIGHTER } from "../models/fighter.js";

const createFighterValid = (req, res, next) => {
  if (req.body.id !== undefined) {
    res.err = {
      status: 400,
      message: "Id in the request body should NOT be present",
    };
    return next();
  }

  if (req.body.health === undefined) {
    req.body.health = 85;
  }

  const { ...body } = req.body;
  const allowedFields = Object.keys(FIGHTER).filter((key) => key !== "id");
  const bodyFields = Object.keys(body);

  const hasExtraFields = bodyFields.some(
    (field) => !allowedFields.includes(field)
  );
  if (hasExtraFields) {
    res.err = {
      status: 400,
      message:
        "Fighter entity to create isn’t valid: extra fields are not allowed",
    };
    return next();
  }

  const hasAllFields = allowedFields.every((field) => field in body);
  if (!hasAllFields) {
    res.err = {
      status: 400,
      message: "Fighter entity to create isn’t valid: missing required fields",
    };
    return next();
  }
  if (!validateFighterFormats(body, res)) {
    return next();
  }

  next();
};

const updateFighterValid = (req, res, next) => {
  if (req.body.id !== undefined) {
    res.err = {
      status: 400,
      message: "Id in the request body should NOT be present",
    };
    return next();
  }

  const { ...body } = req.body;
  const allowedFields = Object.keys(FIGHTER).filter((key) => key !== "id");
  const bodyFields = Object.keys(body);

  if (bodyFields.length === 0) {
    res.err = {
      status: 400,
      message: "At least one field from the model must be present to update",
    };
    return next();
  }

  const hasExtraFields = bodyFields.some(
    (field) => !allowedFields.includes(field)
  );
  if (hasExtraFields) {
    res.err = { status: 400, message: "Extra fields are not allowed" };
    return next();
  }

  if (!validateFighterFormats(body, res)) {
    return next();
  }

  next();
};

const validateFighterFormats = (data, res) => {
  if (
    data.name !== undefined &&
    (typeof data.name !== "string" || data.name.trim() === "")
  ) {
    res.err = { status: 400, message: "Name must be a valid non-empty string" };
    return false;
  }

  if (data.power !== undefined) {
    const power = Number(data.power);
    if (isNaN(power) || power < 1 || power > 100) {
      res.err = {
        status: 400,
        message: "Power must be a number between 1 and 100",
      };
      return false;
    }
  }

  if (data.defense !== undefined) {
    const defense = Number(data.defense);
    if (isNaN(defense) || defense < 1 || defense > 10) {
      res.err = {
        status: 400,
        message: "Defense must be a number between 1 and 10",
      };
      return false;
    }
  }

  if (data.health !== undefined) {
    const health = Number(data.health);
    if (isNaN(health) || health < 80 || health > 120) {
      res.err = {
        status: 400,
        message: "Health must be a number between 80 and 120",
      };
      return false;
    }
  }

  return true;
};

export { createFighterValid, updateFighterValid };
