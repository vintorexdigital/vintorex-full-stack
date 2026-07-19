import { Router } from 'express';
import {
  createCampaign,
  listCampaigns,
  getCampaign,
  updateCampaign,
  deleteCampaign,
  campaignRoi,
} from '../controllers/campaignController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

const mgr = ['super_admin', 'admin', 'sales'];
router.get('/', rbac(['super_admin', 'admin', 'sales', 'support']), listCampaigns);
router.get('/roi', rbac(mgr), campaignRoi);
router.post('/', rbac(mgr), createCampaign);
router.get('/:id', rbac(['super_admin', 'admin', 'sales', 'support']), getCampaign);
router.patch('/:id', rbac(mgr), updateCampaign);
router.delete('/:id', rbac(['super_admin', 'admin']), deleteCampaign);

export default router;
