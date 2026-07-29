const express = require('express');
const cors = require('cors');

const logger = require('./middleware/logger.middleware');
const healthRouter = require('./routes/health.routes');
const authRouter = require('./routes/auth.routes');
const resumeRoutes = require('./routes/resume.routes');
const interviewRoutes = require("./routes/interview.routes");

const AppError = require('./utils/appError');
const errorHandler = require('./middleware/errorHandler');


const app = express();

// =============================
// GLOBAL MIDDLEWARES
// =============================

// Enable CORS
app.use(cors());

// Request Logger
app.use(logger);

// Parse JSON Requests
app.use(express.json({ limit: '10kb' }));

// Parse URL Encoded Data
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Serve Static Uploads (if required)
app.use('/uploads', express.static('uploads'));

// =============================
// ROUTES
// =============================

// Welcome Route
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message:
      'Welcome to the Spirit AI API. System health status is available at /api/health.'
  });
});

// API Routes
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/resume', resumeRoutes);
app.use("/api/interview", interviewRoutes);

// =============================
// 404 Handler
// =============================

app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// =============================
// Global Error Handler
// =============================

app.use(errorHandler);

module.exports = app;