import { dashboardOverview } from '../services/reports.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

// Role-aware overview: admins see global numbers; staff see their own tasks.
export const getDashboard = asyncHandler(async (req, res) => {
  const isAdmin = ['super_admin', 'admin'].includes(req.user.role);
  const overview = await dashboardOverview(isAdmin ? null : req.user.id);
  res.json({ role: req.user.role, ...overview });
});
