/**
 * AdminDashboard – Moodle-style system overview with charts.
 */
import React from 'react';
import { Grid, Typography, Box, Paper, Avatar, Chip } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import GradeIcon from '@mui/icons-material/Grade';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line,
} from 'recharts';
import { useData } from '../../context/DataContext';
import { stats } from '../../data/dummyData';
import StatCard from '../../components/common/StatCard';

const PIE_COLORS = ['#0073e6', '#00875a', '#f98012', '#6554c0', '#de350b', '#ff8b00'];

const ROLE_COLORS = { student: '#4da6ff', teacher: '#57d9a3', admin: '#ff8f73' };

export default function AdminDashboard() {
  const { userList, courses, assignments } = useData();

  const students = userList.filter((u) => u.role === 'student');
  const teachers = userList.filter((u) => u.role === 'teacher');
  const totalSubmissions = assignments.reduce((s, a) => s + a.submissions.length, 0);
  const gradedSubmissions = assignments.reduce((s, a) => s + a.submissions.filter((sub) => sub.grade !== null).length, 0);

  const recentUsers = [...userList].reverse().slice(0, 6);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800}>System Overview</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>All-platform statistics and activity</Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 5 }} alignItems="stretch">
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="Total Users" value={userList.length} icon={<PeopleIcon />} color="#0073e6" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="Students" value={students.length} icon={<PeopleIcon />} color="#6554c0" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="Teachers" value={teachers.length} icon={<AdminPanelSettingsIcon />} color="#57d9a3" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}><StatCard title="Courses" value={courses.length} icon={<SchoolIcon />} color="#f98012" /></Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Enrollment trend */}
        <Grid size={{ xs: 12, md: 8 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, width: '100%' }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>Enrollment Trend</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={stats.enrollmentOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="enrollments" stroke="#0073e6" strokeWidth={2.5} dot={{ r: 4, fill: '#0073e6' }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Category pie */}
        <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, width: '100%' }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>Courses by Category</Typography>
            <ResponsiveContainer width="100%" height={340}>
              <PieChart>
                <Pie data={stats.coursesByCategory} dataKey="count" nameKey="category" cx="50%" cy="50%" outerRadius={90} label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                  {stats.coursesByCategory.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Assignments bar */}
        <Grid size={{ xs: 12, md: 7 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, width: '100%' }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>Submissions vs Graded</Typography>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={assignments.map((a) => ({ name: a.title.slice(0, 18) + '…', Submitted: a.submissions.length, Graded: a.submissions.filter((s) => s.grade !== null).length }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Submitted" fill="#0073e6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Graded" fill="#00875a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Recent users */}
        <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, overflow: 'hidden', width: '100%' }}>
            <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid #e8ecf0' }}>
              <Typography variant="subtitle1" fontWeight={700}>Recent Users</Typography>
            </Box>
            {recentUsers.map((u, idx) => {
              const rc = ROLE_COLORS[u.role] || '#0073e6';
              return (
                <Box key={u.id} sx={{ px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 2, borderBottom: idx < recentUsers.length - 1 ? '1px solid #f4f6f9' : 'none' }}>
                  <Avatar sx={{ width: 32, height: 32, bgcolor: `${rc}22`, color: rc, fontSize: '0.8rem', fontWeight: 700 }}>
                    {u.avatar || u.name?.[0]}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body2" fontWeight={600}>{u.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{u.email}</Typography>
                  </Box>
                  <Chip label={u.role} size="small" sx={{ bgcolor: `${rc}18`, color: rc, fontWeight: 600, fontSize: '0.7rem' }} />
                </Box>
              );
            })}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
