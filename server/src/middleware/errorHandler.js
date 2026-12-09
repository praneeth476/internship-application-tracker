const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal Server Error';

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: Object.values(err.errors).map(
        (item) => item.message
      )
    });
  }

  // Invalid MongoDB ID
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid application ID';
  }

  // Avoid exposing internal server errors
  if (statusCode >= 500) {
    message = 'Internal Server Error';
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

export default errorHandler;