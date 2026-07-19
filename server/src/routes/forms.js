import { Router } from 'express';
import {
  createForm,
  listForms,
  getForm,
  updateForm,
  deleteForm,
  submitForm,
} from '../controllers/formController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();

// Public form render + submission (lead-gen landing pages).
router.get('/:slug', getForm);
router.post('/:slug/submit', submitForm);

// Authenticated management.
router.use(authRequired, rbac(['super_admin', 'admin', 'sales']));
router.get('/', listForms);
router.post('/', createForm);
router.get('/id/:id', getForm);
router.patch('/:id', updateForm);
router.delete('/:id', rbac(['super_admin', 'admin']), deleteForm);

export default router;
