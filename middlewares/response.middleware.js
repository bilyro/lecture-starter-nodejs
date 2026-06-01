const responseMiddleware = (req, res, next) => {
  if (res.err) {
    const statusCode = res.err.status || 400;
    return res.status(statusCode).json({
      error: true,
      message: res.err.message || "An unexpected error occurred.",
    });
  }

  if (res.data) {
    return res.status(200).json(res.data);
  }

  return res.status(404).json({
    error: true,
    message: "Resource not found",
  });
};

export { responseMiddleware };
