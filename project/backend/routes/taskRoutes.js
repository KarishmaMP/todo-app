const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getStats,
} = require('../controllers/taskController');
const { handleValidationErrors } = require('../middleware/validationMiddleware');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const taskValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ min: 3, max: 120 }).withMessage('Title must be 3-120 characters'),
  body('description').optional({ checkFalsy: true }).isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  body('status').optional().isIn(['Pending', 'In-Progress', 'Completed']).withMessage('Invalid status'),
  body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority'),
  body('dueDate').optional({ checkFalsy: true }).isISO8601().withMessage('Invalid due date'),
];

router.use(protect);

router.route('/').get(getTasks).post(taskValidation, handleValidationErrors, createTask);
router.get('/stats', getStats);
router.route('/:id').get(getTaskById).put(taskValidation, handleValidationErrors, updateTask).delete(deleteTask);

module.exports = router;
