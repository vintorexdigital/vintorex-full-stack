import { Router } from 'express';
import {
  listUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  issueToken,
} from '../controllers/userController.js';
import { authRequired, rbac } from '../middlewares/auth.js';

const router = Router();
router.use(authRequired, rbac(['super_admin', 'admin']));

router.get('/', listUsers);
router.post('/', createUser);
router.get('/:id', getUser);
router.patch('/:id', updateUser);
router.delete('/:id', deleteUser);
router.post('/:id/token', issueToken);

export default router;
