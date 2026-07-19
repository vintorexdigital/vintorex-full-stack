import { Router } from 'express';
import {
  createProject,
  listProjects,
  getProject,
  updateProject,
  addMilestone,
  deleteProject,
} from '../controllers/projectController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

const crm = ['super_admin', 'admin', 'sales', 'support'];
router.get('/', rbac(crm), listProjects);
router.post('/', rbac(['super_admin', 'admin', 'sales']), createProject);
router.get('/:id', rbac(crm), getProject);
router.patch('/:id', rbac(['super_admin', 'admin', 'sales']), updateProject);
router.post('/:id/milestones', rbac(['super_admin', 'admin', 'sales', 'support']), addMilestone);
router.delete('/:id', rbac(['super_admin', 'admin']), deleteProject);

export default router;
