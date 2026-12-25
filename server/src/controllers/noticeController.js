const noticeService = require('../services/noticeService');

async function create(req, res, next) {
  try {
    const notice = await noticeService.createNotice(req.userId, req.body);
    res.status(201).json({
      success: true,
      data: { notice },
    });
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const notices = await noticeService.listNotices(req.userId, req.query);
    res.status(200).json({
      success: true,
      data: { notices },
    });
  } catch (error) {
    next(error);
  }
}

async function getOne(req, res, next) {
  try {
    const notice = await noticeService.getNoticeById(req.userId, req.params.id);
    res.status(200).json({
      success: true,
      data: { notice },
    });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const notice = await noticeService.updateNotice(
      req.userId,
      req.params.id,
      req.body
    );
    res.status(200).json({
      success: true,
      data: { notice },
    });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await noticeService.deleteNotice(req.userId, req.params.id);
    res.status(200).json({
      success: true,
      data: { message: 'Notice deleted' },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { create, list, getOne, update, remove };
