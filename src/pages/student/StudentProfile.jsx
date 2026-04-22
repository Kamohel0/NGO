/**
 * StudentProfile – Moodle-style profile page.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Grid, Avatar, TextField, Button, Alert, Divider, Chip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByStudent } from '../../services/courseService';

const ROLE_COLORS = { student: '#4da6ff', teacher: '#57d9a3', admin: '#ff8f73' };

export default function StudentProfile() {
  const { currentUser } = useAuth();
  const { courses, updateUser } = useData();

  const myCourses = getCoursesByStudent(courses, currentUser.id);

  const [editing, setEditing] = useState(false);
  const [form, setForm]       = useState({ name: currentUser.name, email: currentUser.email });
  const [saved, setSaved]     = useState(false);

  const handleSave = () => {
    updateUser(currentUser.id, { name: form.name, email: form.email });
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCancel = () => {
    setForm({ name: currentUser.name, email: currentUser.email });
    setEditing(false);
  };

  const roleColor = ROLE_COLORS[currentUser.role] || '#0073e6';

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={800} sx={{ mb: 0.5 }}>My Profile</Typography>
        <Typography variant="body2" color="text.secondary">Manage your personal information</Typography>
      </Box>

      {saved && <Alert severity="success" sx={{ mb: 3 }}>Profile updated successfully.</Alert>}

      <Grid container spacing={3} alignItems="flex-start">
        {/* Left sidebar */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, mb: 3, textAlign: 'center' }}>
            <Avatar sx={{ width: 96, height: 96, fontSize: '2rem', bgcolor: roleColor, fontWeight: 700, mx: 'auto', mb: 2 }}>
              {currentUser.avatar || currentUser.name?.[0]}
            </Avatar>
            <Typography variant="h6" fontWeight={800}>{currentUser.name}</Typography>
            <Chip
              label={currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}
              size="small"
              sx={{ bgcolor: `${roleColor}22`, color: roleColor, fontWeight: 700, mt: 1, mb: 2.5 }}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, textAlign: 'left', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ fontSize: 15, color: 'text.secondary', flexShrink: 0 }} />
                <Typography variant="caption" color="text.secondary" sx={{ wordBreak: 'break-all' }}>{currentUser.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarTodayIcon sx={{ fontSize: 15, color: 'text.secondary', flexShrink: 0 }} />
                <Typography variant="caption" color="text.secondary">Joined {currentUser.joinedAt}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <SchoolIcon sx={{ fontSize: 15, color: 'text.secondary', flexShrink: 0 }} />
                <Typography variant="caption" color="text.secondary">{myCourses.length} course{myCourses.length !== 1 ? 's' : ''} enrolled</Typography>
              </Box>
            </Box>
            {!editing && (
              <Button fullWidth startIcon={<EditIcon />} variant="outlined" onClick={() => setEditing(true)}>
                Edit Profile
              </Button>
            )}
          </Paper>

          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 3 }}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>Enrolled Courses</Typography>
            <Divider sx={{ mb: 2 }} />
            {myCourses.length === 0 ? (
              <Typography variant="body2" color="text.secondary">No courses enrolled yet.</Typography>
            ) : (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {myCourses.map((c) => (
                  <Chip key={c.id} label={c.title} variant="outlined" size="small" icon={<SchoolIcon />} />
                ))}
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Right main content */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4 }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>Account Information</Typography>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Full Name</Typography>
                <TextField fullWidth size="small" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} disabled={!editing} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Email Address</Typography>
                <TextField fullWidth size="small" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} disabled={!editing} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Role</Typography>
                <TextField fullWidth size="small" value={currentUser.role} disabled />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Member Since</Typography>
                <TextField fullWidth size="small" value={currentUser.joinedAt} disabled />
              </Grid>
            </Grid>
            {editing && (
              <Box sx={{ mt: 3, display: 'flex', gap: 1.5 }}>
                <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave} disabled={!form.name.trim() || !form.email.trim()}>
                  Save Changes
                </Button>
                <Button variant="outlined" startIcon={<CancelIcon />} onClick={handleCancel}>Cancel</Button>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
