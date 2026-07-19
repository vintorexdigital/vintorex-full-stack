'use client';

import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import { ReactNode } from 'react';

const theme = createTheme({
  palette: {
    primary: { main: 'rgb(77, 10, 164)' },
    secondary: { main: '#f59e0b' },
    background: { default: '#f6f7fb' },
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: 'var(--font-geist-sans), system-ui, sans-serif' },
});

export default function MuiProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
