/**
 * AdminReports – Moodle-style analytics with charts.
 */
import React from 'react';
import { Box, Typography, Grid, Paper, Chip } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { stats } from '../../data/dummyData';
import { useData } from '../../context/DataContext';

const PIE_COLORS = ['#4da6ff', '#57d9a3', '#ff8f73'];

export default function AdminReports() {
  const { userList, courses, assignments } = useData();

  const roleData = [
    { role: 'Students', count: userList.filter((u) => u.role === 'student').length },
    { role: 'Teachers', count: userList.filter((u) => u.role === 'teacher').length },
    { role: 'Admins',   count: userList.filter((u) => u.role === 'admin').length },
  ];

  const submissionData = assignments.map((a) => ({
    name: a.title.slice(0, 18) + '…',
    Submitted: a.submissions.length,
    Graded: a.submissions.filter((s) => s.grade !== null).length,
  }));

  const enrollmentData = courses.map((c) => ({
    name: c.title.length > 18 ? c.title.slice(0, 18) + '…' : c.title,
    Students: c.enrolledStudents.length,
  }));

  const totalSubs = assignments.reduce((s, a) => s + a.submissions.length, 0);
  const gradedSubs = assignments.reduce((s, a) => s + a.submissions.filter((sub) => sub.grade !== null).length, 0);

  const summaryStats = [
    { label: 'Total Users',        value: userList.length, icon: <PeopleIcon />,      color: '#0073e6' },
    { label: 'Total Courses',      value: courses.length,  icon: <SchoolIcon />,       color: '#f98012' },
    { label: 'Total Submissions',  value: totalSubs,       icon: <AssignmentIcon />,   color: '#6554c0' },
    { label: 'Graded',             value: gradedSubs,      icon: <CheckCircleIcon />,  color: '#00875a' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800}>Reports &amp; Analytics</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>Platform-wide statistics overview</Typography>
      </Box>

      {/* Summary cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {summaryStats.map(({ label, value, icon, color }) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={label} sx={{ display: 'flex' }}>
            <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 3, display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
              <Box sx={{ width: 46, height: 46, borderRadius: '12px', bgcolor: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {React.cloneElement(icon, { sx: { color, fontSize: 22 } })}
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{label}</Typography>
                <Typography variant="h5" fontWeight={800} lineHeight={1.2}>{value}</Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Charts row 1 */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 7 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, width: '100%' }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>Enrollment Trend</Typography>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={stats.enrollmentOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="enrollments" stroke="#0073e6" strokeWidth={2.5} dot={{ r: 5, fill: '#0073e6' }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, width: '100%' }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>Users by Role</Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={roleData} dataKey="count" nameKey="role" cx="50%" cy="50%" outerRadius={85} label={({ role, percent }) => `${role} ${(percent * 100).toFixed(0)}%`} fontSize={12}>
                  {roleData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {roleData.map((d, i) => (
                <Box key={d.role} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: PIE_COLORS[i] }} />
                    <Typography variant="body2" color="text.secondary">{d.role}</Typography>
                  </Box>
                  <Typography variant="body2" fontWeight={700}>{d.count}</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts row 2 */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, width: '100%' }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>Assignments: Submitted vs Graded</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={submissionData}>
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

        <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2, p: 4, width: '100%' }}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>Student Enrollment per Course</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={enrollmentData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={130} />
                <Tooltip />
                <Bar dataKey="Students" fill="#6554c0" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
