import {
  leadFunnel,
  leadsBySource,
  conversionRate,
  revenueSummary,
  repLeaderboard,
  tasksDue,
  activityFeed,
} from '../services/reports.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

export const getReports = asyncHandler(async (req, res) => {
  const [funnel, sources, conversion, revenue, leaderboard, activities] = await Promise.all([
    leadFunnel(),
    leadsBySource(),
    conversionRate(),
    revenueSummary(),
    repLeaderboard(),
    activityFeed(20),
  ]);
  res.json({ funnel, sources, conversion, revenue, leaderboard, activities });
});

export const getConversion = asyncHandler(async (req, res) => {
  res.json(await conversionRate());
});

export const getRevenue = asyncHandler(async (req, res) => {
  res.json(await revenueSummary());
});

export const getLeaderboard = asyncHandler(async (req, res) => {
  res.json(await repLeaderboard());
});

export const getActivityFeed = asyncHandler(async (req, res) => {
  const { limit } = req.query;
  res.json(await activityFeed(Number(limit) || 15));
});
