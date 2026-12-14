
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid task ID"
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message
    });
  }

  if (err.name === "SyntaxError" && err.status === 400) {
    return res.status(400).json({
      message: "Invalid JSON request"
    });
  }

  res.status(500).json({
    message: "Internal Server Error"
  });
};

module.exports = errorHandler;
