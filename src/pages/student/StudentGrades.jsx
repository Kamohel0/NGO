/**
 * StudentGrades – Moodle-style gradebook.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, LinearProgress, Avatar, InputBase, Grid,
} from '@mui/material';
import GradeIcon from '@mui/icons-material/Grade';
import StarIcon from '@mui/icons-material/Star';
import SchoolIcon from '@mui/icons-material/School';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByStudent, getStudentSubmissions } from '../../services/courseService';
import EmptyState from '../../components/common/EmptyState';

export default function StudentGrades() {
  const { currentUser } = useAuth();
  const { courses, assignments } = useData();
  const [search, setSearch] = useState('');

  const myCourses = getCoursesByStudent(courses, currentUser.id);
  const allSubmissions = getStudentSubmissions(assignments, currentUser.id);
  const graded = allSubmissions.filter((s) => s.submission.grade !== null);
  const pending = allSubmissions.filter((s) => s.submission.grade === null);
  const avgGrade = graded.length
    ? Math.round(graded.reduce((sum, s) => sum + (s.submission.grade / s.assignment.maxScore) * 100, 0) / graded.length)
    : null;
  const highest = graded.length
    ? Math.max(...graded.map((s) => Math.round((s.submission.grade / s.assignment.maxScore) * 100)))
    : null;

  const filtered = allSubmissions.filter((s) =>
    s.assignment.title.toLowerCase().includes(search.toLowerCase())
  );

  const barColor = (pct) => {
    if (pct >= 80) return '#00875a';
    if (pct >= 60) return '#ff8b00';
    return '#de350b';
  };

  const chipColor = (grade, max) => {
    const pct = (grade / max) * 100;
    if (pct >= 80) return 'success';
    if (pct >= 60) return 'warning';
    return 'error';
  };

  const statBox = (label, value, icon, color) => (
    <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box sx={{ width: 46, height: 46, borderRadius: '12px', bgcolor: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {React.cloneElement(icon, { sx: { color, fontSize: 22 } })}
      </Box>
      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{label}</Typography>
        <Typography variant="h6" fontWeight={800}>{value}</Typography>
      </Box>
    </Paper>
  );

  if (allSubmissions.length === 0) return <EmptyState message="No submissions yet." icon={<GradeIcon sx={{ fontSize: 56 }} />} />;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>My Grades</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {graded.length} graded · {pending.length} pending
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'white', border: '1.5px solid #e8ecf0', borderRadius: 2, px: 1.5, py: 0.6, width: 220, '&:focus-within': { borderColor: 'primary.main' } }}>
          <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
          <InputBase placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ fontSize: '0.85rem', flexGrow: 1 }} />
        </Box>
      </Box>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 4 }}>{statBox('Average Score', avgGrade !== null ? `${avgGrade}%` : '—', <GradeIcon />, '#0073e6')}</Grid>
        <Grid size={{ xs: 12, sm: 4 }}>{statBox('Highest Score', highest !== null ? `${highest}%` : '—', <StarIcon />, '#f98012')}</Grid>
        <Grid size={{ xs: 12, sm: 4 }}>{statBox('Graded', `${graded.length} / ${allSubmissions.length}`, <SchoolIcon />, '#00875a')}</Grid>
      </Grid>

      {/* Table */}
      <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2 }}>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f4f6f9' }}>
              <TableRow>
                {['Assignment', 'Course', 'Submitted', 'Status', 'Score', 'Feedback'].map((h) => (
                  <TableCell key={h}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map(({ assignment: a, submission: sub }) => {
                const course = myCourses.find((c) => c.id === a.courseId);
                const pct = sub.grade !== null ? Math.round((sub.grade / a.maxScore) * 100) : null;
                return (
                  <TableRow key={`${a.id}-${sub.studentId}`} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: '#f0f4ff' }}>
                          <GradeIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                        </Avatar>
                        <Typography variant="body2" fontWeight={600}>{a.title}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell><Typography variant="body2">{course?.title || '—'}</Typography></TableCell>
                    <TableCell><Typography variant="body2">{sub.submittedAt}</Typography></TableCell>
                    <TableCell>
                      {sub.grade !== null
                        ? <Chip label="Graded" color="success" size="small" icon={<CheckCircleIcon />} />
                        : <Chip label="Pending" color="warning" size="small" icon={<PendingIcon />} />}
                    </TableCell>
                    <TableCell sx={{ minWidth: 160 }}>
                      {pct !== null ? (
                        <Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                            <Chip label={`${sub.grade}/${a.maxScore}`} color={chipColor(sub.grade, a.maxScore)} size="small" />
                            <Typography variant="caption" fontWeight={700}>{pct}%</Typography>
                          </Box>
                          <LinearProgress variant="determinate" value={pct} sx={{ height: 6, borderRadius: 3, bgcolor: '#e8ecf0', '& .MuiLinearProgress-bar': { bgcolor: barColor(pct) } }} />
                        </Box>
                      ) : <Typography variant="body2" color="text.secondary">—</Typography>}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 200 }}>
                        {sub.feedback || '—'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
