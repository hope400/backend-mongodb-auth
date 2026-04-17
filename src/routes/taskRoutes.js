const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All task routes are protected
router.use(protect);

// GET /api/tasks  — get all tasks
// POST /api/tasks — create a task
router
  .route('/')
  .get(getTasks)
  .post(
    [body('title').notEmpty().withMessage('Task title is required')],
    createTask
  );

// GET /api/tasks/:id  — get one task
// PUT /api/tasks/:id  — update task
// DELETE /api/tasks/:id — delete task
router.route('/:id').get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;
