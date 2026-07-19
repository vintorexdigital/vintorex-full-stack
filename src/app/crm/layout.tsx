'use client';

import { ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import HandshakeIcon from '@mui/icons-material/Handshake';
import CampaignIcon from '@mui/icons-material/Campaign';
import TaskIcon from '@mui/icons-material/Task';
import ReceiptIcon from '@mui/icons-material/Receipt';
import FolderIcon from '@mui/icons-material/Folder';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { BRAND } from '@/lib/constants';
import { useAuth } from '@/lib/crm';
import MuiProvider from '@/components/MuiProvider';

const DRAWER_W = 240;
const NAV = [
  { href: '/crm', label: 'Dashboard', icon: <DashboardIcon /> },
  { href: '/crm/leads', label: 'Leads', icon: <PeopleIcon /> },
  { href: '/crm/deals', label: 'Deals', icon: <HandshakeIcon /> },
  { href: '/crm/companies', label: 'Companies', icon: <PeopleIcon /> },
  { href: '/crm/tasks', label: 'Tasks', icon: <TaskIcon /> },
  { href: '/crm/campaigns', label: 'Campaigns', icon: <CampaignIcon /> },
  { href: '/crm/projects', label: 'Projects', icon: <FolderIcon /> },
  { href: '/crm/invoices', label: 'Invoices', icon: <ReceiptIcon /> },
];

export default function CrmLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true);
  const path = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  if (!user) {
    return <MuiProvider><>{children}</></MuiProvider>; // login page renders itself
  }

  return (
    <MuiProvider>
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1, bgcolor: 'primary.main' }}>
          <Toolbar>
            <IconButton color="inherit" edge="start" onClick={() => setOpen((v) => !v)} sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
              {BRAND.name} · CRM
            </Typography>
            <IconButton color="inherit"><NotificationsIcon /></IconButton>
            <Avatar sx={{ ml: 2, bgcolor: 'secondary.main', width: 32, height: 32 }}>
              {user.name?.[0] || 'U'}
            </Avatar>
            <Typography variant="body2" sx={{ ml: 1, display: { xs: 'none', sm: 'block' } }}>
              {user.name}
            </Typography>
          </Toolbar>
        </AppBar>

        <Drawer
          variant="persistent"
          open={open}
          sx={{
            width: DRAWER_W,
            flexShrink: 0,
            '& .MuiDrawer-paper': { width: DRAWER_W, boxSizing: 'border-box' },
          }}
        >
          <Toolbar />
          <List>
            {NAV.map((item) => (
              <ListItem key={item.href} disablePadding>
                <ListItemButton
                  component={Link}
                  href={item.href}
                  selected={path === item.href}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton onClick={() => { logout(); router.push('/crm'); }}>
                <ListItemIcon sx={{ minWidth: 40 }}><MenuIcon /></ListItemIcon>
                <ListItemText primary="Log out" />
              </ListItemButton>
            </ListItem>
          </List>
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Toolbar />
          {children}
        </Box>
      </Box>
    </MuiProvider>
  );
}
