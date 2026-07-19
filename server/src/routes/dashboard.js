import { Router } from 'express';
import { getDashboard } from '../controllers/dashboardController.js';
import { authRequired } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);
router.get('/', getDashboard);

export default router;
