/**
 * Sidebar – role-based navigation drawer. Moodle Boost-inspired dark sidebar.
 */
import React, { useState } from 'react';
import {
  Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Typography, Box, Divider, Avatar, Chip, useMediaQuery, useTheme, Tooltip,
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// MUI Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import GradeIcon from '@mui/icons-material/Grade';
import PersonIcon from '@mui/icons-material/Person';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlined';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import LogoutIcon from '@mui/icons-material/Logout';
import RateReviewIcon from '@mui/icons-material/RateReview';
import MenuBookIcon from '@mui/icons-material/MenuBook';

const DRAWER_WIDTH = 260;
const SIDEBAR_BG = '#1d2d50';
const SIDEBAR_HOVER = 'rgba(255,255,255,0.06)';
const SIDEBAR_ACTIVE_BG = 'rgba(0,115,230,0.25)';
const SIDEBAR_ACTIVE_BORDER = '#0073e6';
const TEXT_COLOR = 'rgba(255,255,255,0.85)';
const TEXT_MUTED = 'rgba(255,255,255,0.45)';

// Nav items per role
const navItems = {
  student: [
    { label: 'Dashboard',    icon: <DashboardIcon fontSize="small" />, path: '/student/dashboard' },
    { label: 'My Courses',   icon: <MenuBookIcon fontSize="small" />,   path: '/student/courses' },
    { label: 'Assignments',  icon: <AssignmentIcon fontSize="small" />, path: '/student/assignments' },
    { label: 'Grades',       icon: <GradeIcon fontSize="small" />,      path: '/student/grades' },
    { label: 'Profile',      icon: <PersonIcon fontSize="small" />,     path: '/student/profile' },
  ],
  teacher: [
    { label: 'Dashboard',     icon: <DashboardIcon fontSize="small" />,       path: '/teacher/dashboard' },
    { label: 'My Courses',    icon: <MenuBookIcon fontSize="small" />,         path: '/teacher/courses' },
    { label: 'Create Course', icon: <AddCircleOutlineIcon fontSize="small" />, path: '/teacher/create-course' },
    { label: 'Assignments',   icon: <AssignmentIcon fontSize="small" />,       path: '/teacher/assignments' },
    { label: 'Submissions',   icon: <RateReviewIcon fontSize="small" />,       path: '/teacher/submissions' },
    { label: 'Profile',       icon: <PersonIcon fontSize="small" />,           path: '/teacher/profile' },
  ],
  admin: [
    { label: 'Dashboard',   icon: <DashboardIcon fontSize="small" />, path: '/admin/dashboard' },
    { label: 'Users',       icon: <PeopleIcon fontSize="small" />,    path: '/admin/users' },
    { label: 'Courses',     icon: <SchoolIcon fontSize="small" />,    path: '/admin/courses' },
    { label: 'Reports',     icon: <BarChartIcon fontSize="small" />,  path: '/admin/reports' },
    { label: 'Profile',     icon: <PersonIcon fontSize="small" />,    path: '/admin/profile' },
  ],
};

const roleColors = { student: '#4da6ff', teacher: '#57d9a3', admin: '#ff8f73' };
const roleBg     = { student: 'rgba(77,166,255,0.15)', teacher: 'rgba(87,217,163,0.15)', admin: 'rgba(255,143,115,0.15)' };

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const items = navItems[currentUser?.role] || [];

  const handleNav = (path) => {
    navigate(path);
    if (isMobile) onMobileClose();
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: SIDEBAR_BG }}>
      {/* Brand */}
      <Box sx={{ px: 2.5, py: 2.5, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36, height: 36, borderRadius: '10px',
              bgcolor: '#0073e6', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <SchoolIcon sx={{ color: 'white', fontSize: 20 }} />
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.2 }}>
              NGO LMS
            </Typography>
            <Typography variant="caption" sx={{ color: TEXT_MUTED, fontSize: '0.68rem' }}>
              Learning Platform
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* User info */}
      <Box sx={{ px: 2, py: 2, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            sx={{
              bgcolor: roleColors[currentUser?.role] || '#4da6ff',
              color: '#1d2d50',
              width: 38, height: 38,
              fontSize: '0.8rem', fontWeight: 700,
            }}
          >
            {currentUser?.avatar}
          </Avatar>
          <Box sx={{ overflow: 'hidden', flexGrow: 1 }}>
            <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }} noWrap>
              {currentUser?.name}
            </Typography>
            <Box
              sx={{
                display: 'inline-block', mt: 0.3, px: 1, py: 0.1, borderRadius: '20px',
                bgcolor: roleBg[currentUser?.role],
              }}
            >
              <Typography variant="caption" sx={{ color: roleColors[currentUser?.role], fontWeight: 600, textTransform: 'capitalize', fontSize: '0.65rem' }}>
                {currentUser?.role}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Navigation items */}
      <List sx={{ flexGrow: 1, py: 1.5, px: 1 }}>
        {items.map((item) => {
          const active = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.25 }}>
              <ListItemButton
                onClick={() => handleNav(item.path)}
                sx={{
                  borderRadius: '6px',
                  py: 0.9,
                  px: 1.5,
                  borderLeft: active ? `3px solid ${SIDEBAR_ACTIVE_BORDER}` : '3px solid transparent',
                  bgcolor: active ? SIDEBAR_ACTIVE_BG : 'transparent',
                  '&:hover': { bgcolor: active ? SIDEBAR_ACTIVE_BG : SIDEBAR_HOVER },
                  transition: 'all 0.15s ease',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 32,
                    color: 'white',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: active ? 600 : 400,
                  }}
                  sx={{ '& .MuiListItemText-primary': { color: 'white' } }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Logout */}
      <Box sx={{ p: 1, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <ListItemButton
          onClick={() => { logout(); navigate('/login'); }}
          sx={{
            borderRadius: '6px', py: 0.9, px: 1.5,
            '&:hover': { bgcolor: 'rgba(222,53,11,0.15)' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 32, color: 'rgba(255,143,115,0.8)' }}>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Sign Out"
            primaryTypographyProps={{ fontSize: '0.875rem', color: 'rgba(255,143,115,0.9)', fontWeight: 500 }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, border: 'none' } }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop permanent drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none', borderRight: '1px solid rgba(255,255,255,0.05)' },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
