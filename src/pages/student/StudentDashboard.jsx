/**
 * Student Dashboard – Moodle-style overview with progress, deadlines, activity feed.
 */
import React from 'react';
import { Grid, Typography, Box, Paper, LinearProgress, Avatar, Chip, Divider, Button } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import GradeIcon from '@mui/icons-material/Grade';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByStudent, getStudentSubmissions } from '../../services/courseService';
import StatCard from '../../components/common/StatCard';
import CourseCard from '../../components/common/CourseCard';
import EmptyState from '../../components/common/EmptyState';

export default function StudentDashboard() {
  const { currentUser } = useAuth();
  const { courses, assignments } = useData();
  const navigate = useNavigate();

  const myCourses = getCoursesByStudent(courses, currentUser.id);
  const mySubmissions = getStudentSubmissions(assignments, currentUser.id);
  const graded = mySubmissions.filter((s) => s.submission.grade !== null);
  const avgGrade = graded.length
    ? Math.round(graded.reduce((sum, s) => sum + s.submission.grade, 0) / graded.length)
    : null;

  const pending = assignments
    .filter((a) => myCourses.some((c) => c.id === a.courseId))
    .filter((a) => !a.submissions.find((s) => s.studentId === currentUser.id));

  const submitted = mySubmissions.length;

  return (
    <Box>
      {/* Page header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800} color="text.primary">
          Welcome back, {currentUser.name.split(' ')[0]}!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
          Here's what's happening with your courses today.
        </Typography>
      </Box>

      {/* Stats row */}
      <Grid container spacing={3} sx={{ mb: 5 }} alignItems="stretch">
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
          <StatCard title="Enrolled Courses" value={myCourses.length} icon={<SchoolIcon />} color="#0073e6" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
          <StatCard title="Pending Tasks" value={pending.length} icon={<AssignmentIcon />} color="#ff8b00" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
          <StatCard title="Submitted" value={submitted} icon={<CheckCircleIcon />} color="#00875a" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
          <StatCard
            title="Average Grade"
            value={avgGrade !== null ? `${avgGrade}%` : '—'}
            icon={<GradeIcon />}
            color="#f98012"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} alignItems="stretch">
        {/* My Courses */}
        <Grid size={{ xs: 12, lg: 8 }} sx={{ display: 'flex', flexDirection: 'column' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, flexGrow: 1, overflow: 'hidden' }}>
            <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid #e8ecf0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" fontWeight={700}>My Courses</Typography>
              <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/student/courses')}>View all</Button>
            </Box>
            <Box sx={{ p: 3 }}>
              {myCourses.length === 0 ? (
                <EmptyState message="You are not enrolled in any courses yet." />
              ) : (
                <Grid container spacing={2}>
                  {myCourses.slice(0, 4).map((course) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={course.id}>
                      <CourseCard
                        course={course}
                        progress={Math.floor(Math.random() * 60) + 20}
                        actionLabel="Continue"
                        onAction={(c) => navigate(`/student/courses/${c.id}`)}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Right column: Upcoming + Activity */}
        <Grid size={{ xs: 12, lg: 4 }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Upcoming deadlines */}
          <Paper
            elevation={0}
            sx={{ p: 3, borderRadius: 2, border: '1px solid #e8ecf0', flexGrow: 1 }}
          >
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
              Upcoming Deadlines
            </Typography>
            {pending.length === 0 ? (
              <Typography variant="body2" color="text.secondary">No pending assignments. Great work!</Typography>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {pending.slice(0, 4).map((a) => {
                  const course = myCourses.find((c) => c.id === a.courseId);
                  return (
                    <Box key={a.id} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 8, height: 8, borderRadius: '50%', bgcolor: 'warning.main',
                          mt: 0.7, flexShrink: 0,
                        }}
                      />
                      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={600} noWrap>{a.title}</Typography>
                        <Typography variant="caption" color="text.secondary">{course?.title}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.3 }}>
                          <AccessTimeIcon sx={{ fontSize: 11, color: 'error.main' }} />
                          <Typography variant="caption" color="error.main" fontWeight={600}>{a.dueDate}</Typography>
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            )}
            <Button
              size="small" fullWidth variant="outlined" sx={{ mt: 2 }}
              onClick={() => navigate('/student/assignments')}
            >
              All Assignments
            </Button>
          </Paper>

          {/* Recent grades */}
          <Paper elevation={0} sx={{ p: 3, borderRadius: 2, border: '1px solid #e8ecf0', flexGrow: 1 }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>Recent Grades</Typography>
            {graded.length === 0 ? (
              <Typography variant="body2" color="text.secondary">No grades yet.</Typography>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {graded.slice(0, 4).map(({ assignment: a, submission: sub }) => {
                  const pct = Math.round((sub.grade / a.maxScore) * 100);
                  const color = pct >= 80 ? 'success' : pct >= 60 ? 'warning' : 'error';
                  return (
                    <Box key={`${a.id}`}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2" fontWeight={600} noWrap sx={{ maxWidth: '70%' }}>{a.title}</Typography>
                        <Chip label={`${pct}%`} size="small" color={color} sx={{ height: 20, fontSize: '0.7rem' }} />
                      </Box>
                      <LinearProgress
                        variant="determinate" value={pct} color={color}
                        sx={{ height: 4, borderRadius: 2, bgcolor: '#f0f0f0' }}
                      />
                    </Box>
                  );
                })}
              </Box>
            )}
            <Button
              size="small" fullWidth variant="outlined" sx={{ mt: 2 }}
              onClick={() => navigate('/student/grades')}
            >
              Full Grade Report
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

