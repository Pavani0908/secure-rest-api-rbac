const express = require('express');
const { body, param } = require('express-validator');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.get('/', getTasks);

router.post(
  '/',
  [body('title').notEmpty().withMessage('Title is required')],
  validateRequest,
  createTask
);

router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task id')],
  validateRequest,
  getTaskById
);

router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid task id'),
    body('status')
      .optional()
      .isIn(['pending', 'in-progress', 'done'])
      .withMessage('Invalid status'),
  ],
  validateRequest,
  updateTask
);

router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task id')],
  validateRequest,
  deleteTask
);

module.exports = router;

