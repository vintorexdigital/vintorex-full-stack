import { Router } from 'express';
import {
  createActivity,
  listActivities,
  deleteActivity,
} from '../controllers/activityController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

const crm = ['super_admin', 'admin', 'sales', 'support'];
router.get('/', rbac(crm), listActivities);
router.post('/', rbac(['super_admin', 'admin', 'sales', 'support']), createActivity);
router.delete('/:id', rbac(['super_admin', 'admin']), deleteActivity);

export default router;
