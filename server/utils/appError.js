/**
 * Custom AppError class to represent operational errors.
 * Operational errors are predictable errors that we can anticipate (e.g. invalid input, resource not found).
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode || 500;
    this.status = `${this.statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Used to identify anticipated exceptions

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
