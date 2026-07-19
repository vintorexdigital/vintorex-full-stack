import { Router } from 'express';
import {
  getReports,
  getConversion,
  getRevenue,
  getLeaderboard,
  getActivityFeed,
} from '../controllers/reportController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired, rbac(['super_admin', 'admin', 'sales', 'support']));

router.get('/', getReports);
router.get('/conversion', getConversion);
router.get('/revenue', getRevenue);
router.get('/leaderboard', getLeaderboard);
router.get('/activity', getActivityFeed);

export default router;
