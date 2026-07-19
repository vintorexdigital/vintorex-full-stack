import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { pathToFileURL } from 'node:url';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import leadRoutes from './routes/leads.js';
import dealRoutes from './routes/deals.js';
import contactRoutes from './routes/contacts.js';
import activityRoutes from './routes/activities.js';
import taskRoutes from './routes/tasks.js';
import campaignRoutes from './routes/campaigns.js';
import projectRoutes from './routes/projects.js';
import invoiceRoutes from './routes/invoices.js';
import notificationRoutes from './routes/notifications.js';
import userRoutes from './routes/users.js';
import formRoutes from './routes/forms.js';
import reportRoutes from './routes/reports.js';
import dashboardRoutes from './routes/dashboard.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { enforceContactSla, autoCloseStaleLeads } from './services/automation.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: (process.env.CLIENT_ORIGINS || 'http://localhost:3000').split(','),
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', ts: Date.now() }));
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/crm', contactRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/forms', formRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || '127.0.0.1';

// Only auto-start when run directly (not when imported by tests).
const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  connectDB().then(() => {
    app.listen(PORT, HOST, () => {
      console.log(`Vintorex API listening on http://${HOST}:${PORT}`);
    });
    // Scheduled automation (dev interval; use cron/queue in production).
    if (process.env.ENABLE_JOBS !== 'false') {
      const HOUR = 3600 * 1000;
      setInterval(() => enforceContactSla().catch((e) => console.error(e)), HOUR);
      setInterval(() => autoCloseStaleLeads().catch((e) => console.error(e)), 6 * HOUR);
    }
  });
}

export default app;
