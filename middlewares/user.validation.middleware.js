import { USER } from "../models/user.js";

const createUserValid = (req, res, next) => {
  const { id, ...body } = req.body;

  if (req.body.id !== undefined) {
    res.err = {
      status: 400,
      message: "Id in the request body should NOT be present",
    };
    return next();
  }

  const allowedFields = Object.keys(USER).filter((key) => key !== "id");
  const bodyFields = Object.keys(body);

  const hasExtraFields = bodyFields.some(
    (field) => !allowedFields.includes(field)
  );
  if (hasExtraFields) {
    res.err = {
      status: 400,
      message:
        "User entity to create isn’t valid: extra fields are not allowed",
    };
    return next();
  }

  const hasAllFields = allowedFields.every((field) => field in body);
  if (!hasAllFields) {
    res.err = {
      status: 400,
      message: "User entity to create isn’t valid: missing required fields",
    };
    return next();
  }

  if (!validateUserFormats(body, res)) {
    return next();
  }

  next();
};

const updateUserValid = (req, res, next) => {
  const { id, ...body } = req.body;

  if (req.body.id !== undefined) {
    res.err = {
      status: 400,
      message: "Id in the request body should NOT be present",
    };
    return next();
  }

  const allowedFields = Object.keys(USER).filter((key) => key !== "id");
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

  if (!validateUserFormats(body, res)) {
    return next();
  }

  next();
};

const validateUserFormats = (data, res) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  const phoneRegex = /^\+380\d{9}$/;

  if (data.email !== undefined && !emailRegex.test(data.email)) {
    res.err = {
      status: 400,
      message: "Email must belong only to @gmail domain",
    };
    return false;
  }

  if (data.phone !== undefined && !phoneRegex.test(data.phone)) {
    res.err = { status: 400, message: "Phone must match format +380xxxxxxxxx" };
    return false;
  }

  if (
    data.password !== undefined &&
    (typeof data.password !== "string" || data.password.length < 3)
  ) {
    res.err = {
      status: 400,
      message: "Password must be a string with a minimum of 3 characters",
    };
    return false;
  }

  return true;
};

export { createUserValid, updateUserValid };
