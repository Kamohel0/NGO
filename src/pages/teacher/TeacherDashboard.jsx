/**
 * TeacherDashboard – Moodle-style teacher overview.
 */
import React from 'react';
import { Grid, Typography, Box, Paper, Avatar, Chip, Button } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import PendingIcon from '@mui/icons-material/Pending';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByTeacher } from '../../services/courseService';
import StatCard from '../../components/common/StatCard';
import EmptyState from '../../components/common/EmptyState';

const CATEGORY_COLORS = { Technology: '#0073e6', Business: '#f98012', Science: '#00875a', Language: '#6554c0', Health: '#de350b', Arts: '#ff8b00' };

export default function TeacherDashboard() {
  const { currentUser } = useAuth();
  const { courses, assignments, userList } = useData();
  const navigate = useNavigate();

  const myCourses = getCoursesByTeacher(courses, currentUser.id);
  const myCourseIds = myCourses.map((c) => c.id);
  const myAssignments = assignments.filter((a) => myCourseIds.includes(a.courseId));
  const ungradedCount = myAssignments.reduce((sum, a) => sum + a.submissions.filter((s) => s.grade === null).length, 0);
  const totalStudents = new Set(myCourses.flatMap((c) => c.enrolledStudents)).size;

  const recentSubs = myAssignments
    .flatMap((a) => a.submissions.map((s) => ({ ...s, assignmentTitle: a.title, assignmentId: a.id, courseId: a.courseId })))
    .slice(0, 6);

  const getStudentName = (id) => userList?.find((u) => u.id === id)?.name || `Student #${id}`;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800}>Welcome back, {currentUser.name}!</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
          Here's an overview of your teaching activity
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 5 }} alignItems="stretch">
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="My Courses" value={myCourses.length} icon={<SchoolIcon />} color="#0073e6" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="Total Students" value={totalStudents} icon={<PeopleIcon />} color="#6554c0" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="Assignments" value={myAssignments.length} icon={<AssignmentIcon />} color="#f98012" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="Pending Reviews" value={ungradedCount} icon={<PendingIcon />} color="#de350b" /></Grid>
      </Grid>

      <Grid container spacing={3} alignItems="stretch">
        {/* My Courses */}
        <Grid size={{ xs: 12, md: 7 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, overflow: 'hidden', width: '100%' }}>
            <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid #e8ecf0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" fontWeight={700}>My Courses</Typography>
              <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/teacher/courses')} sx={{ textTransform: 'none' }}>
                View all
              </Button>
            </Box>
            {myCourses.length === 0 ? (
              <Box sx={{ p: 3 }}><EmptyState message="No courses yet. Create your first course!" /></Box>
            ) : (
              <Box>
                {myCourses.map((c, idx) => {
                  const color = CATEGORY_COLORS[c.category] || '#0073e6';
                  const aCount = myAssignments.filter((a) => a.courseId === c.id).length;
                  return (
                    <Box
                      key={c.id}
                      sx={{ px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer', borderBottom: idx < myCourses.length - 1 ? '1px solid #f4f6f9' : 'none', '&:hover': { bgcolor: '#f4f6f9' }, transition: 'background 0.15s' }}
                      onClick={() => navigate('/teacher/courses')}
                    >
                      <Box sx={{ width: 40, height: 40, borderRadius: '10px', bgcolor: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <SchoolIcon sx={{ color, fontSize: 20 }} />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="body2" fontWeight={700}>{c.title}</Typography>
                        <Typography variant="caption" color="text.secondary">{c.enrolledStudents.length} students · {aCount} assignments</Typography>
                      </Box>
                      <Chip label={c.category} size="small" sx={{ bgcolor: `${color}18`, color, fontWeight: 600, fontSize: '0.72rem' }} />
                    </Box>
                  );
                })}
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Recent Submissions */}
        <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, overflow: 'hidden', width: '100%' }}>
            <Box sx={{ px: 2.5, py: 2, borderBottom: '1px solid #e8ecf0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" fontWeight={700}>Recent Submissions</Typography>
              <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/teacher/submissions')} sx={{ textTransform: 'none' }}>
                Grade all
              </Button>
            </Box>
            {recentSubs.length === 0 ? (
              <Box sx={{ p: 3 }}><Typography variant="body2" color="text.secondary" textAlign="center">No submissions yet.</Typography></Box>
            ) : (
              <Box>
                {recentSubs.map((s, idx) => (
                  <Box key={`${s.assignmentId}-${s.studentId}`} sx={{ px: 2.5, py: 1.6, display: 'flex', alignItems: 'center', gap: 2, borderBottom: idx < recentSubs.length - 1 ? '1px solid #f4f6f9' : 'none' }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: '#f0f4ff', fontSize: '0.8rem', fontWeight: 700, color: 'primary.main' }}>
                      {getStudentName(s.studentId)[0]}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" fontWeight={600} noWrap>{getStudentName(s.studentId)}</Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>{s.assignmentTitle}</Typography>
                    </Box>
                    {s.grade !== null
                      ? <Chip label={`${s.grade} pts`} size="small" color="success" icon={<CheckCircleIcon />} />
                      : <Chip label="Ungraded" size="small" color="warning" icon={<PendingIcon />} />}
                  </Box>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
