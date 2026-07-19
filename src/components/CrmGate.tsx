'use client';

import { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { useState } from 'react';
import { useAuth } from '@/lib/crm';
import { BRAND } from '@/lib/constants';

export default function CrmGate({ children }: { children: ReactNode }) {
  const { user, ready, login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('admin@vintorex.com');
  const [password, setPassword] = useState('Vintorex@123');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  if (!ready) return null;
  if (user) return <>{children}</>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      await login(email, password);
      router.refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Login failed');
    } finally { setLoading(false); }
  }

  return (
    <BoxCenter>
      <Paper sx={{ p: 4, width: 360 }} elevation={3}>
        <Typography variant="h5" sx={{ fontWeight: 700 }} gutterBottom>
          {BRAND.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          CRM sign in
        </Typography>
        <form onSubmit={submit}>
          <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
          {err && <Alert severity="error" sx={{ mt: 1 }}>{err}</Alert>}
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }} disabled={loading}>
            {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign in'}
          </Button>
        </form>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          Seed: admin@vintorex.com / Vintorex@123
        </Typography>
      </Paper>
    </BoxCenter>
  );
}

function BoxCenter({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', bgcolor: 'background.default', p: 2 }}>
      {children}
    </Box>
  );
}
