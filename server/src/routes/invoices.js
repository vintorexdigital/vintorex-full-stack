import { Router } from 'express';
import {
  createInvoice,
  listInvoices,
  getInvoice,
  updateInvoice,
  deleteInvoice,
  recordPayment,
  listPayments,
} from '../controllers/invoiceController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

const mgr = ['super_admin', 'admin'];
const crm = ['super_admin', 'admin', 'sales', 'support'];
router.get('/', rbac(crm), listInvoices);
router.get('/payments', rbac(mgr), listPayments);
router.post('/', rbac(mgr), createInvoice);
router.get('/:id', rbac(crm), getInvoice);
router.patch('/:id', rbac(mgr), updateInvoice);
router.post('/:id/payments', rbac(mgr), recordPayment);
router.delete('/:id', rbac(mgr), deleteInvoice);

export default router;
