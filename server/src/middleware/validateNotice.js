const mongoose = require('mongoose');
const { AppError } = require('./errorHandler');
const { CATEGORIES, STATUSES } = require('../models/Notice');

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function validateNoticeId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return next(new AppError('Invalid notice ID format', 400));
  }
  return next();
}

function validateCreateNotice(req, res, next) {
  const { title, organisation, category, deadline, officialLink, notes, status } =
    req.body || {};
  const details = [];

  if (!title || typeof title !== 'string' || !title.trim()) {
    details.push('Title is required');
  }
  if (!organisation || typeof organisation !== 'string' || !organisation.trim()) {
    details.push('Organisation is required');
  }
  if (!CATEGORIES.includes(category)) {
    details.push('Category must be exam or job');
  }
  if (!deadline || Number.isNaN(Date.parse(deadline))) {
    details.push('A valid deadline date is required');
  }
  if (officialLink !== undefined && officialLink !== '') {
    if (typeof officialLink !== 'string' || !isValidHttpUrl(officialLink.trim())) {
      details.push('Official link must be a valid http or https URL');
    }
  }
  if (notes !== undefined && typeof notes !== 'string') {
    details.push('Notes must be text');
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    details.push('Status must be saved, applied, or done');
  }

  if (details.length > 0) {
    return next(new AppError('Validation failed', 400, details));
  }
  return next();
}

function validateUpdateNotice(req, res, next) {
  const { title, organisation, category, deadline, officialLink, notes, status } =
    req.body || {};
  const details = [];

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    details.push('Title cannot be empty');
  }
  if (
    organisation !== undefined &&
    (typeof organisation !== 'string' || !organisation.trim())
  ) {
    details.push('Organisation cannot be empty');
  }
  if (category !== undefined && !CATEGORIES.includes(category)) {
    details.push('Category must be exam or job');
  }
  if (deadline !== undefined && Number.isNaN(Date.parse(deadline))) {
    details.push('Deadline must be a valid date');
  }
  if (officialLink !== undefined && officialLink !== '') {
    if (typeof officialLink !== 'string' || !isValidHttpUrl(officialLink.trim())) {
      details.push('Official link must be a valid http or https URL');
    }
  }
  if (notes !== undefined && typeof notes !== 'string') {
    details.push('Notes must be text');
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    details.push('Status must be saved, applied, or done');
  }

  if (details.length > 0) {
    return next(new AppError('Validation failed', 400, details));
  }
  return next();
}

module.exports = {
  validateNoticeId,
  validateCreateNotice,
  validateUpdateNotice,
};
