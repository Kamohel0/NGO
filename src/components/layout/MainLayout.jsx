/**
 * MainLayout – wraps all authenticated pages with the Sidebar + professional top AppBar.
 */
import React, { useState } from 'react';
import {
  Box, AppBar, Toolbar, IconButton, Typography, useMediaQuery, useTheme,
  Badge, Avatar, Menu, MenuItem, Divider, InputBase, Tooltip, ListItemIcon,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpCenterIcon from '@mui/icons-material/HelpCenter';
import SchoolIcon from '@mui/icons-material/School';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';

const DRAWER_WIDTH = 260;

const roleColors = { student: '#4da6ff', teacher: '#57d9a3', admin: '#ff8f73' };

const getTitle = (pathname) => {
  const segments = pathname.split('/').filter(Boolean);
  return segments
    .slice(1)
    .map((s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(' › ') || 'Dashboard';
};

const getProfilePath = (role) => `/${role}/profile`;

export default function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleUserMenuOpen  = (e) => setAnchorEl(e.currentTarget);
  const handleUserMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleUserMenuClose();
    logout();
    navigate('/login');
  };

  const handleProfile = () => {
    handleUserMenuClose();
    navigate(getProfilePath(currentUser?.role));
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      <Box
        component="main"
        sx={{ flexGrow: 1, width: { md: `calc(100% - ${DRAWER_WIDTH}px)` }, display: 'flex', flexDirection: 'column' }}
      >
        {/* Top AppBar */}
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: 'white',
            borderBottom: '1px solid',
            borderColor: 'divider',
            zIndex: (t) => t.zIndex.drawer - 1,
          }}
        >
          <Toolbar sx={{ gap: 1, minHeight: '60px !important' }}>
            {isMobile && (
              <IconButton edge="start" sx={{ mr: 1 }} onClick={() => setMobileOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}

            {/* Page title */}
            <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mr: 'auto' }}>
              {getTitle(location.pathname)}
            </Typography>

            {/* Search bar */}
            <Box
              sx={{
                display: { xs: 'none', sm: 'flex' },
                alignItems: 'center',
                bgcolor: '#f4f6f9',
                border: '1px solid #e8ecf0',
                borderRadius: '20px',
                px: 1.5, py: 0.4,
                gap: 1, mr: 1,
                width: 200,
                '&:focus-within': { borderColor: 'primary.main', bgcolor: 'white' },
                transition: 'all 0.2s',
              }}
            >
              <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              <InputBase placeholder="Search…" sx={{ fontSize: '0.85rem', color: 'text.primary', width: '100%' }} />
            </Box>

            {/* Notifications */}
            <Tooltip title="Notifications">
              <IconButton size="small" sx={{ color: 'text.secondary' }}>
                <Badge badgeContent={3} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: 16, height: 16 } }}>
                  <NotificationsNoneIcon fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* User avatar */}
            <Tooltip title="Account">
              <IconButton onClick={handleUserMenuOpen} size="small" sx={{ ml: 0.5 }}>
                <Avatar
                  sx={{
                    width: 32, height: 32, fontSize: '0.75rem', fontWeight: 700,
                    bgcolor: roleColors[currentUser?.role] || '#4da6ff',
                    color: '#1d2d50',
                  }}
                >
                  {currentUser?.avatar}
                </Avatar>
              </IconButton>
            </Tooltip>

            {/* User dropdown menu */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleUserMenuClose}
              PaperProps={{ elevation: 3, sx: { mt: 1, minWidth: 200, borderRadius: 2 } }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="body2" fontWeight={700}>{currentUser?.name}</Typography>
                <Typography variant="caption" color="text.secondary">{currentUser?.email}</Typography>
              </Box>
              <MenuItem onClick={handleProfile} sx={{ gap: 1.5, py: 1.2, mt: 0.5 }}>
                <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
                My Profile
              </MenuItem>
              <MenuItem onClick={handleUserMenuClose} sx={{ gap: 1.5, py: 1.2 }}>
                <ListItemIcon><HelpCenterIcon fontSize="small" /></ListItemIcon>
                Help &amp; Support
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout} sx={{ gap: 1.5, py: 1.2, color: 'error.main' }}>
                <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
                Sign Out
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {/* Page content */}
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, flexGrow: 1, minHeight: 'calc(100vh - 60px)', overflow: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
