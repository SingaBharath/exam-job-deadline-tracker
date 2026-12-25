const { AppError } = require('./errorHandler');

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

function validateRegister(req, res, next) {
  const { name, email, password } = req.body || {};
  const details = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    details.push('Name must be at least 2 characters');
  }
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    details.push('Please provide a valid email address');
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    details.push('Password must be at least 6 characters');
  }

  if (details.length > 0) {
    return next(new AppError('Validation failed', 400, details));
  }
  return next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body || {};
  const details = [];

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    details.push('Please provide a valid email address');
  }
  if (!password || typeof password !== 'string' || password.length === 0) {
    details.push('Password is required');
  }

  if (details.length > 0) {
    return next(new AppError('Validation failed', 400, details));
  }
  return next();
}

module.exports = { validateRegister, validateLogin };
