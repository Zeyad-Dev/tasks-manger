// One place turns thrown errors into JSON. Controllers return their own 4xx
// responses; anything that reaches here is either a bad id or a real failure.
function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.name === "CastError") {
    return res.status(400).json({ error: `Invalid ${error.path}: ${error.value}` });
  }

  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ errors });
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error" });
}

module.exports = errorHandler;
