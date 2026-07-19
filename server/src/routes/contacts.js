import { Router } from 'express';
import {
  createCompany,
  listCompanies,
  getCompany,
  updateCompany,
  deleteCompany,
  createContact,
  listContacts,
  getContact,
  updateContact,
  deleteContact,
} from '../controllers/contactController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

const crm = ['super_admin', 'admin', 'sales', 'support'];

// Companies
router.get('/companies', rbac(crm), listCompanies);
router.post('/companies', rbac(['super_admin', 'admin', 'sales']), createCompany);
router.get('/companies/:id', rbac(crm), getCompany);
router.patch('/companies/:id', rbac(['super_admin', 'admin', 'sales']), updateCompany);
router.delete('/companies/:id', rbac(['super_admin', 'admin']), deleteCompany);

// Contacts
router.get('/contacts', rbac(crm), listContacts);
router.post('/contacts', rbac(['super_admin', 'admin', 'sales']), createContact);
router.get('/contacts/:id', rbac(crm), getContact);
router.patch('/contacts/:id', rbac(['super_admin', 'admin', 'sales']), updateContact);
router.delete('/contacts/:id', rbac(['super_admin', 'admin']), deleteContact);

export default router;
