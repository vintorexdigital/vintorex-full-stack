import { Router } from 'express';
import {
  createLead,
  listLeads,
  getLead,
  updateLead,
  deleteLead,
  leadPipeline,
} from '../controllers/leadController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();

// Public lead capture (newsletter signup, contact forms, ad landings).
router.post('/', createLead);
// Protected CRM operations.
router.get('/', authRequired, rbac(['super_admin', 'admin', 'sales', 'support']), listLeads);
router.get('/pipeline', authRequired, rbac(['super_admin', 'admin', 'sales']), leadPipeline);
router.get('/:id', authRequired, rbac(['super_admin', 'admin', 'sales', 'support']), getLead);
router.patch('/:id', authRequired, rbac(['super_admin', 'admin', 'sales']), updateLead);
router.delete('/:id', authRequired, rbac(['super_admin', 'admin']), deleteLead);

export default router;
