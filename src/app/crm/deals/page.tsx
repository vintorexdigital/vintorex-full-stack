'use client';

import { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import { apiGet, useAuth } from '@/lib/crm';
import CrmGate from '@/components/CrmGate';

type Deal = {
  _id: string;
  title: string;
  value: number;
  currency: string;
  stage: string;
  probability: number;
  owner?: { name: string };
  expectedCloseDate?: string;
};

const STAGE_COLORS: Record<string, 'default' | 'info' | 'warning' | 'primary' | 'success' | 'error'> = {
  new: 'default', qualified: 'info', proposal: 'warning', negotiation: 'primary', won: 'success', lost: 'error',
};

function DealsInner() {
  const { token } = useAuth();
  const [deals, setDeals] = useState<Deal[] | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!token) return;
    apiGet('/deals?limit=100', token).then((d) => setDeals(d.deals)).catch((e) => setErr(e.message));
  }, [token]);

  if (err) return <Typography color="error">{err}</Typography>;
  if (!deals) return <LinearProgress />;

  const total = deals.reduce((s, d) => s + d.value, 0);
  const won = deals.filter((d) => d.stage === 'won').reduce((s, d) => s + d.value, 0);

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>Deals</Typography>
        <Typography variant="body2" color="text.secondary">
          Pipeline ₹{(total / 1000).toFixed(0)}k · Won ₹{(won / 1000).toFixed(0)}k
        </Typography>
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Owner</TableCell>
              <TableCell>Stage</TableCell>
              <TableCell>Probability</TableCell>
              <TableCell align="right">Value</TableCell>
              <TableCell>Close</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {deals.map((d) => (
              <TableRow key={d._id} hover>
                <TableCell><strong>{d.title}</strong></TableCell>
                <TableCell>{d.owner?.name || '—'}</TableCell>
                <TableCell><Chip label={d.stage} size="small" color={STAGE_COLORS[d.stage] || 'default'} /></TableCell>
                <TableCell>{d.probability}%</TableCell>
                <TableCell align="right">{d.currency} {d.value.toLocaleString()}</TableCell>
                <TableCell>{d.expectedCloseDate ? new Date(d.expectedCloseDate).toLocaleDateString() : '—'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}

export default function DealsPage() {
  return <CrmGate><DealsInner /></CrmGate>;
}
