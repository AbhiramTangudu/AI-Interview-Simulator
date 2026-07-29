/**
 * Global centralized error handling middleware.
 * Formats errors to strictly adhere to the project API response schema.
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Something went wrong on the server';
  let errors = [];

  // 1) Mongoose Validation Errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    errors = Object.values(err.errors).map((el) => el.message);
  }

  // 2) MongoDB Duplicate Field Code 11000 (e.g. Email collision)
  else if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate Key Error';
    const field = Object.keys(err.keyValue)[0];
    errors = [`The value for field '${field}' already exists. Please choose another value.`];
  }

  // 3) Mongoose Cast Errors (e.g. invalid Hex ID lookup)
  else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid Format';
    errors = [`Invalid input for field: ${err.path}`];
  }

  // 4) JWT Signature Validation Errors
  else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
    errors = ['The security token provided is invalid. Please log in again.'];
  }

  // 5) JWT Expired Errors
  else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
    errors = ['Your login session has expired. Please log in again.'];
  }

  // 6) Generic System & Unexpected Errors
  else {
    // If error is not operational, log stack trace for debugging
    if (!err.isOperational) {
      console.error('CRITICAL ERROR 💥:', err);
      
      if (process.env.NODE_ENV === 'production') {
        message = 'Internal server error';
        errors = ['An unexpected error occurred. Please try again later.'];
      } else {
        errors = [err.message, err.stack];
      }
    } else {
      errors = [err.message];
    }
  }

  // Output strict standardized format (Step 11)
  res.status(statusCode).json({
    success: false,
    message,
    errors
  });
};

module.exports = errorHandler;
