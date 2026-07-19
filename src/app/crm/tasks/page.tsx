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

function TasksInner() {
  const { token } = useAuth();
  const [rows, setRows] = useState<any[] | null>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [err, setErr] = useState('');
  useEffect(() => {
    if (!token) return;
    apiGet('/tasks', token).then((d) => setRows(d.tasks)).catch((e) => setErr(e.message));
  }, [token]);
  if (err) return <Typography color="error">{err}</Typography>;
  if (!rows) return <LinearProgress />;
  return (
    <Stack spacing={2}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Tasks</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>Title</TableCell><TableCell>Assigned</TableCell><TableCell>Priority</TableCell><TableCell>Due</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
          <TableBody>
            {rows.map((t) => (
              <TableRow key={t._id} hover>
                <TableCell><strong>{t.title}</strong></TableCell>
                <TableCell>{t.assignedTo?.name || '—'}</TableCell>
                <TableCell><Chip label={t.priority} size="small" color={t.priority === 'high' ? 'error' : 'default'} /></TableCell>
                <TableCell>{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}</TableCell>
                <TableCell>{t.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
export default function Page() { return <CrmGate><TasksInner /></CrmGate>; }
