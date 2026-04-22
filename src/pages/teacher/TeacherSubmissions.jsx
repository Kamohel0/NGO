/**
 * TeacherSubmissions – Moodle-style grading interface.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Button, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Alert, Avatar, InputBase, Tabs, Tab,
} from '@mui/material';
import GradeIcon from '@mui/icons-material/Grade';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByTeacher } from '../../services/courseService';
import EmptyState from '../../components/common/EmptyState';

export default function TeacherSubmissions() {
  const { currentUser } = useAuth();
  const { courses, assignments, userList, gradeSubmission } = useData();

  const myCourses = getCoursesByTeacher(courses, currentUser.id);
  const myCourseIds = myCourses.map((c) => c.id);

  const allSubmissions = assignments
    .filter((a) => myCourseIds.includes(a.courseId))
    .flatMap((a) =>
      a.submissions.map((s) => ({ ...s, assignmentId: a.id, assignmentTitle: a.title, maxScore: a.maxScore, courseId: a.courseId }))
    );

  const [tab, setTab]         = useState('all');
  const [search, setSearch]   = useState('');
  const [gradeOpen, setGradeOpen] = useState(false);
  const [selected, setSelected]   = useState(null);
  const [gradeVal, setGradeVal]   = useState('');
  const [feedback, setFeedback]   = useState('');
  const [saved, setSaved]         = useState(false);

  const getStudentName = (id) => userList?.find((u) => u.id === id)?.name || `Student #${id}`;
  const getCourseName = (id) => myCourses.find((c) => c.id === id)?.title || '—';

  const handleOpen = (sub) => { setSelected(sub); setGradeVal(sub.grade ?? ''); setFeedback(sub.feedback ?? ''); setSaved(false); setGradeOpen(true); };

  const handleGrade = () => {
    gradeSubmission(selected.assignmentId, selected.studentId, Number(gradeVal), feedback);
    setSaved(true);
    setTimeout(() => setGradeOpen(false), 900);
  };

  const filtered = allSubmissions
    .filter((s) => tab === 'all' || (tab === 'ungraded' ? s.grade === null : s.grade !== null))
    .filter((s) => getStudentName(s.studentId).toLowerCase().includes(search.toLowerCase()) || s.assignmentTitle.toLowerCase().includes(search.toLowerCase()));

  const ungradedCount = allSubmissions.filter((s) => s.grade === null).length;
  const gradedCount   = allSubmissions.filter((s) => s.grade !== null).length;

  if (allSubmissions.length === 0) return <EmptyState message="No submissions yet from students." icon={<GradeIcon sx={{ fontSize: 56 }} />} />;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>Student Submissions</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {allSubmissions.length} total · {ungradedCount} awaiting grading
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'white', border: '1.5px solid #e8ecf0', borderRadius: 2, px: 1.5, py: 0.6, width: 240, '&:focus-within': { borderColor: 'primary.main' } }}>
          <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
          <InputBase placeholder="Search student or assignment…" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ fontSize: '0.85rem', flexGrow: 1 }} />
        </Box>
      </Box>

      <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ borderBottom: '1px solid #e8ecf0', px: 1, minHeight: 44 }} TabIndicatorProps={{ style: { height: 3, borderRadius: '3px 3px 0 0' } }}>
          <Tab value="all" label={`All (${allSubmissions.length})`} sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.82rem', minHeight: 44 }} />
          <Tab value="ungraded" label={`Ungraded (${ungradedCount})`} sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.82rem', minHeight: 44 }} />
          <Tab value="graded" label={`Graded (${gradedCount})`} sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.82rem', minHeight: 44 }} />
        </Tabs>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f4f6f9' }}>
              <TableRow>
                {['Student', 'Assignment', 'Course', 'Submitted', 'Note', 'Grade', 'Action'].map((h) => (
                  <TableCell key={h}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>No submissions found.</TableCell></TableRow>
              ) : (
                filtered.map((sub, idx) => (
                  <TableRow key={`${sub.assignmentId}-${sub.studentId}`} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: '#f0f4ff', fontSize: '0.8rem', fontWeight: 700, color: 'primary.main' }}>
                          {getStudentName(sub.studentId)[0]}
                        </Avatar>
                        <Typography variant="body2" fontWeight={600}>{getStudentName(sub.studentId)}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell><Typography variant="body2">{sub.assignmentTitle}</Typography></TableCell>
                    <TableCell><Typography variant="body2">{getCourseName(sub.courseId)}</Typography></TableCell>
                    <TableCell><Typography variant="body2">{sub.submittedAt}</Typography></TableCell>
                    <TableCell><Typography variant="body2" color="text.secondary" sx={{ maxWidth: 160 }} noWrap>{sub.fileUrl || sub.note || '—'}</Typography></TableCell>
                    <TableCell>
                      {sub.grade !== null
                        ? <Chip label={`${sub.grade}/${sub.maxScore}`} size="small" color="success" icon={<CheckCircleIcon />} />
                        : <Chip label="Pending" size="small" color="warning" icon={<PendingIcon />} />}
                    </TableCell>
                    <TableCell>
                      <Button size="small" variant={sub.grade === null ? 'contained' : 'outlined'} onClick={() => handleOpen(sub)} sx={{ py: 0.4 }}>
                        {sub.grade === null ? 'Grade' : 'Edit'}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Grade dialog */}
      <Dialog open={gradeOpen} onClose={() => setGradeOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Grade Submission</DialogTitle>
        <DialogContent>
          {saved && <Alert severity="success" sx={{ mb: 2 }}>Grade saved!</Alert>}
          <Typography variant="body2" fontWeight={600} gutterBottom>{selected?.assignmentTitle}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Student: {selected && getStudentName(selected.studentId)}</Typography>
          <TextField
            fullWidth label={`Score (max ${selected?.maxScore})`} type="number"
            value={gradeVal} onChange={(e) => setGradeVal(e.target.value)}
            inputProps={{ min: 0, max: selected?.maxScore }}
            margin="normal"
          />
          <TextField fullWidth label="Feedback (optional)" value={feedback} onChange={(e) => setFeedback(e.target.value)} multiline rows={3} margin="normal" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setGradeOpen(false)} variant="outlined">Cancel</Button>
          <Button variant="contained" onClick={handleGrade} disabled={gradeVal === ''}>Save Grade</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
