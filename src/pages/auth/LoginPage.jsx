/**
 * LoginPage – professional split-screen login. Moodle Boost-inspired.
 */
import React, { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, Link, InputAdornment, IconButton, Divider, Chip, Stack,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getHomeRoute } from '../../services/authService';

// Quick-login demo credentials
const demoAccounts = [
  { label: 'Student', email: 'alice@example.com', password: 'password123', color: '#4da6ff' },
  { label: 'Teacher', email: 'carol@example.com', password: 'password123', color: '#57d9a3' },
  { label: 'Admin',   email: 'admin@example.com', password: 'admin123',    color: '#ff8f73' },
];

const features = [
  'Access your courses anytime, anywhere',
  'Submit and track assignments online',
  'View grades and feedback instantly',
  'Communicate with instructors',
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = login(form.email.trim(), form.password);
    setLoading(false);
    if (result.success) {
      const stored = JSON.parse(localStorage.getItem('lms_user'));
      navigate(getHomeRoute(stored.role));
    } else {
      setError(result.error);
    }
  };

  const handleDemo = (acc) => {
    const result = login(acc.email, acc.password);
    if (result.success) {
      const stored = JSON.parse(localStorage.getItem('lms_user'));
      navigate(getHomeRoute(stored.role));
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: '#f4f6f9' }}>
      {/* Left branding panel */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'center',
          width: '45%',
          background: 'linear-gradient(160deg, #1d2d50 0%, #0073e6 100%)',
          px: 7,
          py: 6,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <Box sx={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.04)' }} />
        <Box sx={{ position: 'absolute', bottom: -60, left: -60, width: 240, height: 240, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.04)' }} />

        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 5 }}>
          <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SchoolIcon sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ color: 'white', fontWeight: 800, lineHeight: 1 }}>NGO LMS</Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.7rem' }}>Learning Management System</Typography>
          </Box>
        </Box>

        {/* Headline */}
        <Typography variant="h3" sx={{ color: 'white', fontWeight: 800, lineHeight: 1.2, mb: 2 }}>
          Empower your<br />learning journey
        </Typography>
        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', mb: 4, lineHeight: 1.8 }}>
          A world-class platform built for students, teachers, and administrators.
        </Typography>

        {/* Feature bullets */}
        <Stack spacing={1.5}>
          {features.map((f) => (
            <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <CheckCircleOutlineIcon sx={{ color: '#57d9a3', fontSize: 18 }} />
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>{f}</Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      {/* Right login panel */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 2, sm: 4 },
          py: 4,
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 420 }}>
          {/* Mobile-only logo */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1, mb: 4 }}>
            <SchoolIcon sx={{ color: 'primary.main', fontSize: 32 }} />
            <Typography variant="h5" fontWeight={800} color="primary.main">NGO LMS</Typography>
          </Box>

          <Typography variant="h4" fontWeight={800} color="text.primary" gutterBottom>
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
            Sign in to your account to continue learning.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>
          )}

          {/* Login form */}
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Typography variant="caption" fontWeight={600} color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
              EMAIL ADDRESS
            </Typography>
            <TextField
              fullWidth name="email" type="email"
              placeholder="you@example.com"
              value={form.email} onChange={handleChange}
              sx={{ mb: 2 }} required autoFocus
              size="medium"
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
              <Typography variant="caption" fontWeight={600} color="text.secondary">PASSWORD</Typography>
              <Link href="#" variant="caption" underline="hover">Forgot password?</Link>
            </Box>
            <TextField
              fullWidth name="password"
              type={showPw ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password} onChange={handleChange}
              required
              size="medium"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPw(!showPw)} edge="end" size="small">
                      {showPw ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit" fullWidth variant="contained" size="large"
              sx={{ mt: 3, py: 1.4, fontSize: '0.95rem' }} disabled={loading}
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </Button>
          </Box>

          <Typography variant="body2" sx={{ mt: 2.5, textAlign: 'center', color: 'text.secondary' }}>
            Don&apos;t have an account?{' '}
            <Link component={RouterLink} to="/register" fontWeight={600}>Create one</Link>
          </Typography>

          {/* Demo quick-login */}
          <Box sx={{ mt: 4, p: 2.5, bgcolor: '#f0f4ff', borderRadius: 2, border: '1px dashed #b3c7f7' }}>
            <Typography variant="caption" fontWeight={700} color="primary.dark" sx={{ display: 'block', mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Demo Accounts
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {demoAccounts.map((acc) => (
                <Button
                  key={acc.label}
                  size="small"
                  variant="outlined"
                  onClick={() => handleDemo(acc)}
                  sx={{
                    flex: 1, borderColor: acc.color, color: acc.color,
                    '&:hover': { bgcolor: `${acc.color}15`, borderColor: acc.color },
                    fontWeight: 600, fontSize: '0.78rem',
                  }}
                >
                  {acc.label}
                </Button>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}


