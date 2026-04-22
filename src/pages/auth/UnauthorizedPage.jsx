/**
 * UnauthorizedPage – 403 access denied page.
 */
import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getHomeRoute } from '../../services/authService';

export default function UnauthorizedPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleHome = () => {
    if (currentUser) navigate(getHomeRoute(currentUser.role));
    else navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f4f6f9', p: 3 }}>
      <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 3, p: { xs: 4, sm: 6 }, textAlign: 'center', maxWidth: 440 }}>
        <Box sx={{ width: 72, height: 72, borderRadius: '50%', bgcolor: '#de350b18', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
          <LockIcon sx={{ fontSize: 36, color: '#de350b' }} />
        </Box>
        <Typography variant="h4" fontWeight={800} sx={{ mb: 1 }}>Access Denied</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          You don't have permission to view this page. Please contact your administrator if you believe this is a mistake.
        </Typography>
        <Button variant="contained" startIcon={<HomeIcon />} onClick={handleHome} sx={{ fontWeight: 700, px: 4 }}>
          Go to Home
        </Button>
      </Paper>
    </Box>
  );
}
