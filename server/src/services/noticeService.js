const { Notice, CATEGORIES, STATUSES } = require('../models/Notice');
const { AppError } = require('../middleware/errorHandler');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function createNotice(userId, payload) {
  const notice = await Notice.create({
    user: userId,
    title: payload.title.trim(),
    organisation: payload.organisation.trim(),
    category: payload.category,
    deadline: new Date(payload.deadline),
    officialLink: (payload.officialLink || '').trim(),
    notes: (payload.notes || '').trim(),
    status: payload.status || 'saved',
  });
  return notice;
}

async function listNotices(userId, query = {}) {
  const filter = { user: userId };

  if (query.search && typeof query.search === 'string' && query.search.trim()) {
    filter.title = { $regex: escapeRegex(query.search.trim()), $options: 'i' };
  }
  if (query.category && CATEGORIES.includes(query.category)) {
    filter.category = query.category;
  }
  if (query.status && STATUSES.includes(query.status)) {
    filter.status = query.status;
  }

  const sortOrder = query.sort === 'desc' ? -1 : 1;
  return Notice.find(filter).sort({ deadline: sortOrder, createdAt: -1 });
}

async function getNoticeById(userId, noticeId) {
  // Scoping by both _id and user guarantees users cannot read others' notices
  const notice = await Notice.findOne({ _id: noticeId, user: userId });
  if (!notice) {
    throw new AppError('Notice not found', 404);
  }
  return notice;
}

async function updateNotice(userId, noticeId, payload) {
  const updates = {};
  if (payload.title !== undefined) updates.title = payload.title.trim();
  if (payload.organisation !== undefined) {
    updates.organisation = payload.organisation.trim();
  }
  if (payload.category !== undefined) updates.category = payload.category;
  if (payload.deadline !== undefined) updates.deadline = new Date(payload.deadline);
  if (payload.officialLink !== undefined) {
    updates.officialLink = payload.officialLink.trim();
  }
  if (payload.notes !== undefined) updates.notes = payload.notes.trim();
  if (payload.status !== undefined) updates.status = payload.status;

  const notice = await Notice.findOneAndUpdate(
    { _id: noticeId, user: userId },
    updates,
    { new: true, runValidators: true }
  );

  if (!notice) {
    throw new AppError('Notice not found', 404);
  }
  return notice;
}

async function deleteNotice(userId, noticeId) {
  const notice = await Notice.findOneAndDelete({ _id: noticeId, user: userId });
  if (!notice) {
    throw new AppError('Notice not found', 404);
  }
  return notice;
}

module.exports = {
  createNotice,
  listNotices,
  getNoticeById,
  updateNotice,
  deleteNotice,
};
