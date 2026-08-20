const mongoose = require('mongoose');

const STATUS_VALUES = ['Pending', 'In-Progress', 'Completed'];
const PRIORITY_VALUES = ['Low', 'Medium', 'High'];
const PRIORITY_ORDER = { Low: 1, Medium: 2, High: 3 };

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: STATUS_VALUES,
        message: 'Status must be one of: Pending, In-Progress, Completed',
      },
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: {
        values: PRIORITY_VALUES,
        message: 'Priority must be one of: Low, Medium, High',
      },
      default: 'Medium',
    },
    dueDate: {
      type: Date,
      default: null,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

taskSchema.index({ userId: 1, status: 1 });
taskSchema.index({ userId: 1, priority: 1 });
taskSchema.index({ userId: 1, title: 'text', description: 'text' });

module.exports = mongoose.model('Task', taskSchema);
module.exports.STATUS_VALUES = STATUS_VALUES;
module.exports.PRIORITY_VALUES = PRIORITY_VALUES;
module.exports.PRIORITY_ORDER = PRIORITY_ORDER;
