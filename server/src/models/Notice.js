const mongoose = require('mongoose');

const CATEGORIES = ['exam', 'job'];
const STATUSES = ['saved', 'applied', 'done'];

const noticeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [150, 'Title must be at most 150 characters'],
    },
    organisation: {
      type: String,
      required: [true, 'Organisation is required'],
      trim: true,
      maxlength: [120, 'Organisation must be at most 120 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: 'Category must be either exam or job',
      },
    },
    deadline: {
      type: Date,
      required: [true, 'Deadline is required'],
    },
    officialLink: {
      type: String,
      trim: true,
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Notes must be at most 1000 characters'],
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: 'Status must be saved, applied, or done',
      },
      default: 'saved',
    },
  },
  { timestamps: true }
);

const Notice = mongoose.model('Notice', noticeSchema);

module.exports = { Notice, CATEGORIES, STATUSES };
