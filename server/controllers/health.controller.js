/**
 * Controller to handle API health check status requests.
 */
exports.getHealthStatus = (req, res, next) => {
  res.status(200).json({
    status: 'OK',
    message: 'Spirit AI backend is running'
  });
};
