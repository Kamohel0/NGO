/**
 * TeacherAssignments – Moodle-style assignment management.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Button, TextField, Dialog, DialogTitle,
  DialogContent, DialogActions, MenuItem, Alert, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip, Avatar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByTeacher } from '../../services/courseService';
import EmptyState from '../../components/common/EmptyState';

export default function TeacherAssignments() {
  const { currentUser } = useAuth();
  const { courses, assignments, addAssignment } = useData();

  const myCourses = getCoursesByTeacher(courses, currentUser.id);
  const myCourseIds = myCourses.map((c) => c.id);
  const myAssignments = assignments.filter((a) => myCourseIds.includes(a.courseId));

  const [open, setOpen]   = useState(false);
  const [form, setForm]   = useState({ courseId: '', title: '', description: '', dueDate: '', maxScore: 100 });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.courseId) e.courseId = 'Select a course.';
    if (!form.title.trim()) e.title = 'Title is required.';
    if (!form.dueDate) e.dueDate = 'Due date is required.';
    return e;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addAssignment({ ...form, courseId: Number(form.courseId), maxScore: Number(form.maxScore) });
    setSaved(true);
    setTimeout(() => { setSaved(false); setOpen(false); setForm({ courseId: '', title: '', description: '', dueDate: '', maxScore: 100 }); setErrors({}); }, 1000);
  };

  const handleOpen = () => { setErrors({}); setSaved(false); setOpen(true); };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Assignments</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {myAssignments.length} assignment{myAssignments.length !== 1 ? 's' : ''} across your courses
          </Typography>
        </Box>
        <Button startIcon={<AddIcon />} variant="contained" onClick={handleOpen}>
          New Assignment
        </Button>
      </Box>

      {myAssignments.length === 0 ? (
        <EmptyState message="No assignments created yet." icon={<AssignmentIcon sx={{ fontSize: 56 }} />} />
      ) : (
        <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2 }}>
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f4f6f9' }}>
                <TableRow>
                  {['Assignment', 'Course', 'Due Date', 'Max Score', 'Submissions'].map((h) => (
                    <TableCell key={h}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {myAssignments.map((a) => {
                  const course = myCourses.find((c) => c.id === a.courseId);
                  return (
                    <TableRow key={a.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#fff3e0' }}>
                            <AssignmentIcon sx={{ fontSize: 16, color: '#f98012' }} />
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={600}>{a.title}</Typography>
                            <Typography variant="caption" color="text.secondary">{a.description?.slice(0, 48)}…</Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell><Typography variant="body2">{course?.title || '—'}</Typography></TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTimeIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
                          <Typography variant="body2">{a.dueDate}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell><Typography variant="body2" fontWeight={600}>{a.maxScore} pts</Typography></TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <PeopleIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
                          <Chip label={`${a.submissions.length} submitted`} size="small" color="info" />
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* New Assignment dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Create New Assignment</DialogTitle>
        <DialogContent>
          {saved && <Alert severity="success" sx={{ mb: 2 }}>Assignment created!</Alert>}
          <TextField select fullWidth label="Course" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} margin="normal" error={!!errors.courseId} helperText={errors.courseId}>
            <MenuItem value="">Select course…</MenuItem>
            {myCourses.map((c) => <MenuItem key={c.id} value={c.id}>{c.title}</MenuItem>)}
          </TextField>
          <TextField fullWidth label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} margin="normal" error={!!errors.title} helperText={errors.title} />
          <TextField fullWidth label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} margin="normal" multiline rows={2} />
          <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
            <TextField fullWidth label="Due Date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} InputLabelProps={{ shrink: true }} error={!!errors.dueDate} helperText={errors.dueDate} />
            <TextField fullWidth label="Max Score" type="number" value={form.maxScore} onChange={(e) => setForm({ ...form, maxScore: e.target.value })} inputProps={{ min: 1 }} />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)} variant="outlined">Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>Create Assignment</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
