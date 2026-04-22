/**
 * AdminProfile – Moodle-style admin profile.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Grid, Avatar, TextField, Button, Alert, Divider, Chip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const ROLE_COLOR = '#ff8f73';

export default function AdminProfile() {
  const { currentUser } = useAuth();
  const { userList, courses, updateUser } = useData();

  const students = userList.filter((u) => u.role === 'student').length;
  const teachers = userList.filter((u) => u.role === 'teacher').length;

  const [editing, setEditing] = useState(false);
  const [form, setForm]       = useState({ name: currentUser.name, email: currentUser.email });
  const [saved, setSaved]     = useState(false);

  const handleSave = () => {
    updateUser(currentUser.id, form);
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const statBox = (icon, label, value, color) => (
    <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box sx={{ width: 38, height: 38, borderRadius: '10px', bgcolor: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {React.cloneElement(icon, { sx: { color, fontSize: 18 } })}
      </Box>
      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{label}</Typography>
        <Typography variant="h6" fontWeight={800} lineHeight={1.2}>{value}</Typography>
      </Box>
    </Paper>
  );

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={800} sx={{ mb: 0.5 }}>Admin Profile</Typography>
        <Typography variant="body2" color="text.secondary">Manage your administrator account</Typography>
      </Box>

      {saved && <Alert severity="success" sx={{ mb: 3 }}>Profile updated successfully.</Alert>}

      <Grid container spacing={3} alignItems="flex-start">
        {/* Left sidebar */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, mb: 3, textAlign: 'center' }}>
            <Avatar sx={{ width: 96, height: 96, fontSize: '2rem', bgcolor: ROLE_COLOR, fontWeight: 700, mx: 'auto', mb: 2 }}>
              {currentUser.avatar || currentUser.name?.[0]}
            </Avatar>
            <Typography variant="h6" fontWeight={800}>{currentUser.name}</Typography>
            <Chip label="Administrator" size="small" sx={{ bgcolor: `${ROLE_COLOR}22`, color: ROLE_COLOR, fontWeight: 700, mt: 1, mb: 2.5 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, textAlign: 'left', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ fontSize: 15, color: 'text.secondary', flexShrink: 0 }} />
                <Typography variant="caption" color="text.secondary" sx={{ wordBreak: 'break-all' }}>{currentUser.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarTodayIcon sx={{ fontSize: 15, color: 'text.secondary', flexShrink: 0 }} />
                <Typography variant="caption" color="text.secondary">Joined {currentUser.joinedAt}</Typography>
              </Box>
            </Box>
            {!editing && (
              <Button fullWidth startIcon={<EditIcon />} variant="outlined" onClick={() => setEditing(true)}>
                Edit Profile
              </Button>
            )}
          </Paper>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {statBox(<PeopleIcon />, 'Students', students, '#0073e6')}
            {statBox(<AdminPanelSettingsIcon />, 'Teachers', teachers, '#57d9a3')}
            {statBox(<SchoolIcon />, 'Courses', courses.length, '#f98012')}
          </Box>
        </Grid>

        {/* Right main content */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4 }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>Account Information</Typography>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={3}>
              {[['Full Name', 'name', 'text'], ['Email Address', 'email', 'email']].map(([label, key, type]) => (
                <Grid size={{ xs: 12, sm: 6 }} key={key}>
                  <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>{label}</Typography>
                  <TextField fullWidth size="small" type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} disabled={!editing} />
                </Grid>
              ))}
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Role</Typography>
                <TextField fullWidth size="small" value="Administrator" disabled />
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
                <Button variant="outlined" startIcon={<CancelIcon />} onClick={() => { setForm({ name: currentUser.name, email: currentUser.email }); setEditing(false); }}>
                  Cancel
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
