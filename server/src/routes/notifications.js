import { Router } from 'express';
import {
  listNotifications,
  markRead,
  markAllRead,
  unreadCount,
} from '../controllers/notificationController.js';
import { authRequired } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired);

router.get('/', listNotifications);
router.get('/unread-count', unreadCount);
router.post('/read-all', markAllRead);
router.patch('/:id/read', markRead);

export default router;
