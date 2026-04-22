/**
 * StudentAssignments – Moodle-style assignment list with status tracking.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Button, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Alert, InputBase, Tabs, Tab, Avatar,
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import SearchIcon from '@mui/icons-material/Search';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByStudent } from '../../services/courseService';
import EmptyState from '../../components/common/EmptyState';

const STATUS = { all: 'All', pending: 'Pending', submitted: 'Submitted', graded: 'Graded' };

export default function StudentAssignments() {
  const { currentUser } = useAuth();
  const { courses, assignments, submitAssignment } = useData();

  const myCourses = getCoursesByStudent(courses, currentUser.id);
  const myCourseIds = myCourses.map((c) => c.id);
  const myAssignments = assignments.filter((a) => myCourseIds.includes(a.courseId));

  const [tab, setTab]         = useState('all');
  const [search, setSearch]   = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selected, setSelected]     = useState(null);
  const [fileNote, setFileNote]     = useState('');
  const [success, setSuccess]       = useState('');

  const getSubmission = (a) => a.submissions.find((s) => s.studentId === currentUser.id);

  const getStatus = (a) => {
    const sub = getSubmission(a);
    if (!sub) return 'pending';
    if (sub.grade !== null) return 'graded';
    return 'submitted';
  };

  const filtered = myAssignments
    .filter((a) => tab === 'all' || getStatus(a) === tab)
    .filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

  const handleOpen = (a) => { setSelected(a); setFileNote(''); setSuccess(''); setDialogOpen(true); };

  const handleSubmit = () => {
    if (!fileNote.trim()) return;
    submitAssignment(selected.id, currentUser.id, fileNote.trim());
    setSuccess('Assignment submitted successfully!');
    setTimeout(() => setDialogOpen(false), 1500);
  };

  const statusChip = (a) => {
    const sub = getSubmission(a);
    if (!sub) return <Chip label="Not Submitted" color="warning" size="small" icon={<PendingIcon />} />;
    if (sub.grade !== null) return <Chip label={`${sub.grade}/${a.maxScore}`} color="success" size="small" icon={<CheckCircleIcon />} />;
    return <Chip label="Submitted" color="info" size="small" icon={<CheckCircleIcon />} />;
  };

  const counts = {
    all: myAssignments.length,
    pending: myAssignments.filter((a) => getStatus(a) === 'pending').length,
    submitted: myAssignments.filter((a) => getStatus(a) === 'submitted').length,
    graded: myAssignments.filter((a) => getStatus(a) === 'graded').length,
  };

  if (myAssignments.length === 0) return <EmptyState message="No assignments found for your courses." icon={<AssignmentIcon sx={{ fontSize: 56 }} />} />;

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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'white', border: '1.5px solid #e8ecf0', borderRadius: 2, px: 1.5, py: 0.6, width: 220, '&:focus-within': { borderColor: 'primary.main' } }}>
          <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
          <InputBase placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ fontSize: '0.85rem', flexGrow: 1 }} />
        </Box>
      </Box>

      {/* Tabs */}
      <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, mb: 3 }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ borderBottom: '1px solid #e8ecf0', px: 1, minHeight: 44 }}
          TabIndicatorProps={{ style: { height: 3, borderRadius: '3px 3px 0 0' } }}
        >
          {Object.entries(STATUS).map(([key, label]) => (
            <Tab
              key={key} value={key}
              label={`${label} (${counts[key]})`}
              sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.82rem', minHeight: 44 }}
            />
          ))}
        </Tabs>

        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f4f6f9' }}>
              <TableRow>
                {['Assignment', 'Course', 'Due Date', 'Max Score', 'Status', 'Action'].map((h) => (
                  <TableCell key={h}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                    No assignments found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((a) => {
                  const sub = getSubmission(a);
                  const course = myCourses.find((c) => c.id === a.courseId);
                  return (
                    <TableRow key={a.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#f0f4ff', mt: 0.2 }}>
                            <AssignmentIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={600}>{a.title}</Typography>
                            <Typography variant="caption" color="text.secondary">{a.description?.slice(0, 50)}…</Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{course?.title || '—'}</Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTimeIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
                          <Typography variant="body2">{a.dueDate}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>{a.maxScore} pts</Typography>
                      </TableCell>
                      <TableCell>{statusChip(a)}</TableCell>
                      <TableCell>
                        {!sub && (
                          <Button size="small" variant="contained" onClick={() => handleOpen(a)} sx={{ py: 0.4 }}>
                            Submit
                          </Button>
                        )}
                        {sub && (
                          <Typography variant="caption" color="text.secondary">{sub.submittedAt}</Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Submit dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Submit Assignment</DialogTitle>
        <DialogContent>
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>{selected?.title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>{selected?.description}</Typography>
          <TextField
            fullWidth
            label="Submission Link or Notes"
            placeholder="e.g. https://github.com/you/project or describe your work"
            value={fileNote}
            onChange={(e) => setFileNote(e.target.value)}
            multiline rows={4}
            size="medium"
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setDialogOpen(false)} variant="outlined">Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={!fileNote.trim()}>
            Submit Assignment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

