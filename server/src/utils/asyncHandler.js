// Express 4 does not catch rejected promises from async handlers, so every
// async route is wrapped in this to pass the error to the error handler.
function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

module.exports = { asyncHandler };
