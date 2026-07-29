const User = require('../models/User');
const { verifyAccessToken } = require('../utils/jwt');
const AppError = require('../utils/appError');

/**
 * Route protection middleware to authorize requests based on Bearer Access Tokens.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Check authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('Unauthorized: Access token is missing.', 401));
    }

    // Verify access token signature and expiration
    let decoded;
    try {
      decoded = verifyAccessToken(token);
    } catch (error) {
      return next(new AppError('Unauthorized: Invalid or expired access token.', 401));
    }

    // Lookup user in DB to verify account existence
    const currentUser = await User.findById(decoded.id).select('-password');
    if (!currentUser) {
      return next(
        new AppError('Unauthorized: The user belonging to this token no longer exists.', 401)
      );
    }

    // Mount user to the request context
    req.user = currentUser;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = protect;
