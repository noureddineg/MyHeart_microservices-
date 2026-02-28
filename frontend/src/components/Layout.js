import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Box, Drawer, AppBar, Toolbar, List, Typography, Divider,
  ListItem, ListItemButton, ListItemIcon, ListItemText,
  IconButton, Avatar, Menu, MenuItem, Chip, Tooltip
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ReceiptIcon from '@mui/icons-material/Receipt';
import ScienceIcon from '@mui/icons-material/Science';
import MedicationIcon from '@mui/icons-material/Medication';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

const DRAWER_WIDTH = 240;

const patientNav = [
  { label: 'Tableau de bord', icon: <DashboardIcon />, path: '/patient/dashboard' },
  { label: 'Mes Rendez-vous', icon: <CalendarMonthIcon />, path: '/patient/rdv' },
  { label: 'Mon Dossier', icon: <FolderSharedIcon />, path: '/patient/dossier' },
  { label: 'Mes Factures', icon: <ReceiptIcon />, path: '/patient/factures' },
  { label: 'Mes Analyses', icon: <ScienceIcon />, path: '/patient/labo' },
  { label: 'Ordonnances', icon: <MedicationIcon />, path: '/patient/ordonnances' },
  { label: 'Médecins', icon: <MedicalServicesIcon />, path: '/medecins' },
];

const medecinNav = [
  { label: 'Tableau de bord', icon: <DashboardIcon />, path: '/medecin/dashboard' },
  { label: 'Mes RDV', icon: <CalendarMonthIcon />, path: '/medecin/rdv' },
  { label: 'Mes Patients', icon: <PeopleIcon />, path: '/medecin/patients' },
  { label: 'Consultations', icon: <FolderSharedIcon />, path: '/medecin/consultations' },
  { label: 'Ordonnances', icon: <MedicationIcon />, path: '/medecin/ordonnances' },
  { label: 'Analyses Labo', icon: <ScienceIcon />, path: '/medecin/labo' },
];

const adminNav = [
  { label: 'Tableau de bord', icon: <DashboardIcon />, path: '/admin/dashboard' },
  { label: 'Patients', icon: <PeopleIcon />, path: '/admin/patients' },
  { label: 'Médecins', icon: <MedicalServicesIcon />, path: '/admin/medecins' },
  { label: 'Rendez-vous', icon: <CalendarMonthIcon />, path: '/admin/rdv' },
  { label: 'Facturation', icon: <ReceiptIcon />, path: '/admin/factures' },
  { label: 'Laboratoire', icon: <ScienceIcon />, path: '/admin/labo' },
  { label: 'Pharmacie', icon: <MedicationIcon />, path: '/admin/ordonnances' },
];

const roleColor = { PATIENT: '#1976d2', MEDECIN: '#2e7d32', ADMIN: '#c62828', PHARMACIEN: '#6a1b9a', LABORANTIN: '#e65100' };

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);

  const navItems = user?.role === 'MEDECIN' ? medecinNav
    : user?.role === 'ADMIN' ? adminNav
    : patientNav;

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* AppBar */}
      <AppBar position="fixed" elevation={0} sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: '#fff',
        borderBottom: '1px solid #e2e8f0',
        color: 'text.primary',
      }}>
        <Toolbar>
          <IconButton onClick={() => setOpen(!open)} edge="start" sx={{ mr: 1 }}>
            {open ? <ChevronLeftIcon /> : <MenuIcon />}
          </IconButton>
          <Box display="flex" alignItems="center" gap={1} sx={{ flexGrow: 1 }}>
            <FavoriteIcon sx={{ color: '#e53e3e', fontSize: 28 }} />
            <Typography variant="h6" fontWeight={700} color="#e53e3e">MyHeart</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
              Système de Santé
            </Typography>
          </Box>
          <Chip
            label={user?.role}
            size="small"
            sx={{ bgcolor: roleColor[user?.role] || '#666', color: '#fff', fontWeight: 600, mr: 2 }}
          />
          <Tooltip title="Mon compte">
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar sx={{ width: 36, height: 36, bgcolor: roleColor[user?.role] || '#666', fontSize: 14 }}>
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </Avatar>
            </IconButton>
          </Tooltip>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
            <MenuItem disabled>
              <Typography variant="body2" fontWeight={600}>{user?.firstName} {user?.lastName}</Typography>
            </MenuItem>
            <MenuItem disabled>
              <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <LogoutIcon fontSize="small" sx={{ mr: 1 }} /> Se déconnecter
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer variant="persistent" open={open} sx={{
        width: open ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH, boxSizing: 'border-box',
          borderRight: '1px solid #e2e8f0', bgcolor: '#fff',
          pt: '64px',
        },
      }}>
        <Box sx={{ p: 2 }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
            Navigation
          </Typography>
        </Box>
        <List dense>
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <ListItem key={item.path} disablePadding sx={{ px: 1, mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  selected={active}
                  sx={{
                    borderRadius: 2,
                    '&.Mui-selected': {
                      bgcolor: '#fee2e2', color: '#c62828',
                      '& .MuiListItemIcon-root': { color: '#c62828' },
                    },
                    '&:hover': { bgcolor: '#f1f5f9' },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: active ? '#c62828' : 'text.secondary' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{
        flexGrow: 1, p: 3, pt: '80px',
        transition: 'margin 0.2s',
        ml: open ? 0 : `-${DRAWER_WIDTH}px`,
      }}>
        {children}
      </Box>
    </Box>
  );
}
