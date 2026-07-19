'use client';

import { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import { apiGet, useAuth } from '@/lib/crm';
import CrmGate from '@/components/CrmGate';

function CompaniesInner() {
  const { token } = useAuth();
  const [rows, setRows] = useState<any[] | null>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [err, setErr] = useState('');
  useEffect(() => {
    if (!token) return;
    apiGet('/crm/companies', token).then((d) => setRows(d.companies)).catch((e) => setErr(e.message));
  }, [token]);
  if (err) return <Typography color="error">{err}</Typography>;
  if (!rows) return <LinearProgress />;
  return (
    <Stack spacing={2}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Companies</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Industry</TableCell><TableCell>Owner</TableCell></TableRow></TableHead>
          <TableBody>
            {rows.map((c) => (
              <TableRow key={c._id} hover>
                <TableCell><strong>{c.name}</strong></TableCell>
                <TableCell>{c.industry || '—'}</TableCell>
                <TableCell>{c.owner?.name || '—'}</TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && <TableRow><TableCell colSpan={3} align="center">No companies.</TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
export default function Page() { return <CrmGate><CompaniesInner /></CrmGate>; }
