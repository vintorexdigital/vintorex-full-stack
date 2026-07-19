import { Router } from 'express';
import {
  createDeal,
  listDeals,
  getDeal,
  updateDeal,
  deleteDeal,
  dealPipeline,
} from '../controllers/dealController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

const crm = ['super_admin', 'admin', 'sales', 'support'];
router.get('/', rbac(crm), listDeals);
router.get('/pipeline', rbac(['super_admin', 'admin', 'sales']), dealPipeline);
router.post('/', rbac(['super_admin', 'admin', 'sales']), createDeal);
router.get('/:id', rbac(crm), getDeal);
router.patch('/:id', rbac(['super_admin', 'admin', 'sales']), updateDeal);
router.delete('/:id', rbac(['super_admin', 'admin']), deleteDeal);

export default router;
