const mongoose = require('mongoose');
const Task = require('../models/Task');
const { PRIORITY_ORDER, STATUS_VALUES, PRIORITY_VALUES } = require('../models/Task');

const STATUS_SET = new Set(STATUS_VALUES);
const PRIORITY_SET = new Set(PRIORITY_VALUES);
const SORTABLE = new Set(['createdAt', 'updatedAt', 'dueDate', 'priority', 'title']);

const buildQuery = (userId, query) => {
  const filter = { userId };
  if (STATUS_SET.has(query.status)) filter.status = query.status;
  if (PRIORITY_SET.has(query.priority)) filter.priority = query.priority;
  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: 'i' } },
      { description: { $regex: query.search, $options: 'i' } },
    ];
  }
  return filter;
};

const buildSort = (query) => {
  const sortBy = SORTABLE.has(query.sortBy) ? query.sortBy : 'createdAt';
  const order = query.order === 'asc' ? 1 : -1;
  if (sortBy === 'priority') return { priority: order };
  return { [sortBy]: order };
};

exports.getTasks = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
    const filter = buildQuery(req.user._id, req.query);
    const sort = buildSort(req.query);

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
      Task.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: 'Tasks fetched successfully',
      data: {
        tasks,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalTasks: total,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, message: 'Task fetched successfully', data: task });
  } catch (error) {
    next(error);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const task = await Task.create({
      title,
      description: description || '',
      status: status || 'Pending',
      priority: priority || 'Medium',
      dueDate: dueDate || null,
      userId: req.user._id,
    });
    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const { title, description, status, priority, dueDate } = req.body;
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate || null;
    const saved = await task.save();
    res.status(200).json({ success: true, message: 'Task updated successfully', data: saved });
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, message: 'Task deleted successfully', data: {} });
  } catch (error) {
    next(error);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const agg = await Task.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const stats = { total: 0, Pending: 0, 'In-Progress': 0, Completed: 0 };
    agg.forEach((s) => { stats[s._id] = s.count; stats.total += s.count; });
    res.status(200).json({ success: true, message: 'Stats fetched successfully', data: stats });
  } catch (error) {
    next(error);
  }
};
