/**
 * CreateCourse – Moodle-style course creation form.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, TextField, Button, Alert, Grid, MenuItem, Divider,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlined';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const CATEGORIES = ['Technology', 'Business', 'Science', 'Language', 'Health', 'Arts', 'Other'];
const INITIAL = { title: '', description: '', category: '', thumbnail: '' };

export default function CreateCourse() {
  const { currentUser } = useAuth();
  const { addCourse } = useData();
  const navigate = useNavigate();

  const [form, setForm]     = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required.';
    if (!form.description.trim()) e.description = 'Description is required.';
    if (!form.category) e.category = 'Category is required.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addCourse({
      ...form,
      teacherId: currentUser.id,
      teacherName: currentUser.name,
      createdAt: new Date().toISOString().split('T')[0],
    });
    setSuccess(true);
    setForm(INITIAL);
    setTimeout(() => navigate('/teacher/courses'), 1600);
  };

  const field = (label, key, extra = {}) => (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>{label}</Typography>
      <TextField
        fullWidth size="small" value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        error={!!errors[key]} helperText={errors[key]}
        {...extra}
      />
    </Box>
  );

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={800} sx={{ mb: 0.5 }}>Create New Course</Typography>
        <Typography variant="body2" color="text.secondary">Fill in the details below to publish a new course for students.</Typography>
      </Box>

      {success && <Alert severity="success" sx={{ mb: 3 }}>Course created! Redirecting to My Courses…</Alert>}

      <Grid container spacing={3} alignItems="flex-start">
        {/* Main form */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4 }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>Course Details</Typography>
            <Divider sx={{ mb: 3 }} />
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>{field('Course Title', 'title', { placeholder: 'e.g. Introduction to Web Development' })}</Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Category</Typography>
                  <TextField
                    select fullWidth size="small" value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    error={!!errors.category} helperText={errors.category}
                  >
                    <MenuItem value="">Select category…</MenuItem>
                    {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>{field('Thumbnail URL (optional)', 'thumbnail', { placeholder: 'https://…' })}</Grid>
                <Grid size={{ xs: 12 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', mb: 0.5 }}>Description</Typography>
                  <TextField
                    fullWidth multiline rows={5} size="small" value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    error={!!errors.description} helperText={errors.description}
                    placeholder="Describe what students will learn in this course…"
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 3, display: 'flex', gap: 1.5 }}>
                <Button type="submit" variant="contained" startIcon={<AddCircleOutlineIcon />} size="large">
                  Publish Course
                </Button>
                <Button variant="outlined" onClick={() => navigate('/teacher/courses')}>Cancel</Button>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Tips sidebar */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, mb: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>Publishing Tips</Typography>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {[
                { icon: '📝', title: 'Clear Title', text: 'Use a concise, descriptive title that tells students exactly what they will learn.' },
                { icon: '🗂️', title: 'Pick the Right Category', text: 'Choosing the correct category helps students discover your course in searches.' },
                { icon: '📖', title: 'Detailed Description', text: 'Explain course objectives, prerequisites, and what students will accomplish.' },
                { icon: '🖼️', title: 'Add a Thumbnail', text: 'A compelling image increases enrollment. Use a clear, high-quality graphic.' },
              ].map(({ icon, title, text }) => (
                <Box key={title} sx={{ display: 'flex', gap: 1.5 }}>
                  <Typography sx={{ fontSize: '1.2rem', mt: 0.1 }}>{icon}</Typography>
                  <Box>
                    <Typography variant="body2" fontWeight={700} sx={{ mb: 0.3 }}>{title}</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>{text}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>

          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 3, bgcolor: '#f0f7ff' }}>
            <Typography variant="body2" fontWeight={700} color="primary" sx={{ mb: 1 }}>Ready to publish?</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              Your course will be immediately visible to all enrolled students once you click Publish Course.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
