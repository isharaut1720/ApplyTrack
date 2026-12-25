function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
}

function errorHandler(error, req, res, next) {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = error.message || 'Something went wrong.';

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors).map(item => item.message).join(' ');
  } else if (error.name === 'CastError') {
    statusCode = 400;
    message = 'The supplied value is not valid.';
  } else if (error.code === 11000) {
    statusCode = 409;
    message = 'A record with these details already exists.';
  }

  if (statusCode === 500 && process.env.NODE_ENV === 'production') {
    message = 'An unexpected server error occurred.';
  }

  res.status(statusCode).json({ message });
}

module.exports = { notFound, errorHandler };
