import { Router } from 'express';
import {
  createTask,
  listTasks,
  getTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

const crm = ['super_admin', 'admin', 'sales', 'support'];
router.get('/', rbac(crm), listTasks);
router.post('/', rbac(['super_admin', 'admin', 'sales', 'support']), createTask);
router.get('/:id', rbac(crm), getTask);
router.patch('/:id', rbac(['super_admin', 'admin', 'sales', 'support']), updateTask);
router.delete('/:id', rbac(['super_admin', 'admin']), deleteTask);

export default router;
