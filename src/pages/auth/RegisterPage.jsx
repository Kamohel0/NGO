/**
 * RegisterPage – Moodle-style registration.
 */
import React, { useState } from 'react';
import {
  Box, Paper, TextField, Button, Typography, Alert,
  InputAdornment, IconButton, MenuItem, Select, FormControl,
  Divider,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SchoolIcon from '@mui/icons-material/School';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState({ name: '', email: '', password: '', role: 'student' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError]   = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form.name, form.email, form.password, form.role);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left panel */}
      <Box sx={{ flex: '0 0 440px', background: 'linear-gradient(160deg,#1d2d50 0%,#0073e6 100%)', display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', p: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
          <SchoolIcon sx={{ fontSize: 44, color: '#fff' }} />
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800, letterSpacing: '-0.5px' }}>NGO LMS</Typography>
        </Box>
        <Typography variant="h5" sx={{ color: 'rgba(255,255,255,0.95)', fontWeight: 700, mb: 1.5, textAlign: 'center' }}>
          Start Learning Today
        </Typography>
        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', maxWidth: 300 }}>
          Join thousands of learners and educators on our platform.
        </Typography>
      </Box>

      {/* Right panel */}
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f4f6f9', p: 3 }}>
        <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 3, p: 5, width: '100%', maxWidth: 420 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <PersonAddIcon sx={{ color: 'primary.main', fontSize: 26 }} />
            <Typography variant="h5" fontWeight={800}>Create Account</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Fill in the details to register</Typography>

          {error && <Alert severity="error" sx={{ mb: 2.5 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Full Name</Typography>
              <TextField fullWidth size="small" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Email Address</Typography>
              <TextField fullWidth size="small" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Password</Typography>
              <TextField fullWidth size="small" type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required
                InputProps={{ endAdornment: <InputAdornment position="end"><IconButton size="small" onClick={() => setShowPw(!showPw)}>{showPw ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> }} />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>I am a</Typography>
              <FormControl fullWidth size="small">
                <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="teacher">Teacher</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 1, py: 1.4, fontWeight: 700, borderRadius: 1.5 }}>
              Create Account
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />
          <Typography variant="body2" align="center" color="text.secondary">
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#0073e6', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
