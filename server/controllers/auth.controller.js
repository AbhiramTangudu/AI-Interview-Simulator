const User = require('../models/User');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt');
const AppError = require('../utils/appError');

/**
 * Helper to validate registration inputs based on strict security guidelines.
 */
const validateRegistrationData = (name, email, password) => {
  const errors = [];

  if (!name || name.trim() === '') {
    errors.push('Name is required');
  }

  // Email format regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Please provide a valid email address');
  }

  // Password rules check
  if (!password) {
    errors.push('Password is required');
  } else {
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
  }

  return errors;
};

/**
 * Handles User Registration
 * POST /api/auth/register
 */
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, avatar } = req.body;

    // 1) Input validation
    const validationErrors = validateRegistrationData(name, email, password);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    // 2) Check duplicate email proactively
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Duplicate key error',
        errors: ['The email address is already registered. Please choose another.']
      });
    }

    // 3) Create user
    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: role || 'student',
      avatar: avatar || ''
    });

    // 4) Generate JWT tokens
    const accessToken = generateAccessToken(newUser);
    const refreshToken = generateRefreshToken(newUser);

    // 5) Remove password from output representation
    const userOutput = newUser.toObject();
    delete userOutput.password;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: userOutput,
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Handles User Login
 * POST /api/auth/login
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1) Validate credentials presence
    if (!email || !password) {
      return next(new AppError('Please provide email and password', 400));
    }

    // 2) Find user by email and request hashed password field
    const user = await User.findOne({
      email: email.toLowerCase()
    }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication failed',
        errors: ['Invalid email or password']
      });
    }

    // 3) Match credentials using bcrypt compare helper
    const isCorrect = await user.comparePassword(password);
    if (!isCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Authentication failed',
        errors: ['Invalid email or password']
      });
    }

    // 4) Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Remove password
    const userOutput = user.toObject();
    delete userOutput.password;

    res.status(200).json({
      success: true,
      message: 'User logged in successfully',
      data: {
        user: userOutput,
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Refreshes Authentication Tokens
 * POST /api/auth/refresh
 */
exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return next(new AppError('Refresh token is required.', 400));
    }

    // 1) Verify refresh token signature
    let decoded;
    try {
      decoded = verifyRefreshToken(refreshToken);
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Token verification failed',
        errors: ['Invalid or expired refresh token. Please log in again.']
      });
    }

    // 2) Verify user account still exists
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication failed',
        errors: ['User belonging to this token does no longer exist.']
      });
    }

    // 3) Create fresh tokens
    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    res.status(200).json({
      success: true,
      message: 'Tokens refreshed successfully',
      data: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Handles User Profile Fetching (Protected)
 * GET /api/auth/profile
 */
exports.getProfile = async (req, res, next) => {
  try {
    // req.user has already been populated by auth protect middleware (excluding password)
    res.status(200).json({
      success: true,
      message: 'User profile fetched successfully',
      data: {
        user: req.user
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Handles User Logout
 * POST /api/auth/logout
 */
exports.logout = async (req, res, next) => {
  try {
    // In stateless JWT architectures, log out is completed by deleting tokens client-side.
    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
