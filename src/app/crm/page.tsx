'use client';

import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { BarChart } from '@mui/x-charts';
import { apiGet, useAuth } from '@/lib/crm';
import CrmGate from '@/components/CrmGate';

type Dash = {
  role: string;
  counts: { leads: number; openDeals: number; openInvoices: number; openTasks: number };
  funnel: { _id: string; count: number }[];
  sources: { _id: string; count: number }[];
  conversion: { total: number; won: number; rate: number };
  revenue: { collected: number; outstanding: number; pipelineValue: number };
  tasksDue: { _id: string; title: string; dueDate: string }[];
};

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <Paper sx={{ p: 2.5 }}>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 700 }}>{value}</Typography>
      {sub && <Typography variant="caption" color="text.secondary">{sub}</Typography>}
    </Paper>
  );
}

function DashboardInner() {
  const { token } = useAuth();
  const [data, setData] = useState<Dash | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!token) return;
    apiGet('/dashboard', token).then(setData).catch((e) => setErr(e.message));
  }, [token]);

  if (err) return <Typography color="error">{err}</Typography>;
  if (!data) return <LinearProgress />;

  const fmt = (n: number) => '₹' + (n / 1000).toFixed(0) + 'k';
  const maxSrc = Math.max(1, ...data.sources.map((d) => d.count));

  return (
    <Stack spacing={3}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Dashboard</Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6, md: 3 }}><StatCard label="Leads" value={data.counts.leads} /></Grid>
        <Grid size={{ xs: 6, md: 3 }}><StatCard label="Open Deals" value={data.counts.openDeals} /></Grid>
        <Grid size={{ xs: 6, md: 3 }}><StatCard label="Open Invoices" value={data.counts.openInvoices} /></Grid>
        <Grid size={{ xs: 6, md: 3 }}><StatCard label="Open Tasks" value={data.counts.openTasks} /></Grid>
        <Grid size={{ xs: 12, md: 4 }}><StatCard label="Revenue (collected)" value={fmt(data.revenue.collected)} sub={`Outstanding ${fmt(data.revenue.outstanding)}`} /></Grid>
        <Grid size={{ xs: 12, md: 4 }}><StatCard label="Pipeline value" value={fmt(data.revenue.pipelineValue)} /></Grid>
        <Grid size={{ xs: 12, md: 4 }}><StatCard label="Lead→Won rate" value={(data.conversion.rate * 100).toFixed(1) + '%'} sub={`${data.conversion.won}/${data.conversion.total} won`} /></Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }} gutterBottom>Lead funnel</Typography>
            <BarChart
              height={260}
              xAxis={[{ scaleType: 'band', data: data.funnel.map((f) => f._id) }]}
              series={[{ data: data.funnel.map((f) => f.count), color: 'rgb(77, 10, 164)' }]}
            />
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }} gutterBottom>Leads by source</Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              {data.sources.map((d) => (
                <Box key={d._id}>
                  <Typography variant="caption">{d._id} ({d.count})</Typography>
                  <LinearProgress variant="determinate" value={(d.count / maxSrc) * 100} sx={{ height: 8, borderRadius: 4 }} />
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }} gutterBottom>Tasks due</Typography>
        {data.tasksDue.length === 0 && <Typography variant="body2" color="text.secondary">No overdue tasks.</Typography>}
        {data.tasksDue.map((t) => (
          <Typography key={t._id} variant="body2" sx={{ py: 0.5 }}>
            • {t.title} — due {new Date(t.dueDate).toLocaleDateString()}
          </Typography>
        ))}
      </Paper>
    </Stack>
  );
}

export default function DashboardPage() {
  return <CrmGate><DashboardInner /></CrmGate>;
}
