/**
 * App.jsx – root component that sets up routing tree.
 *
 * Route structure:
 *   /                    → redirect to /login
 *   /login               → LoginPage
 *   /register            → RegisterPage
 *   /unauthorized        → UnauthorizedPage
 *
 *   /student/*           → ProtectedRoute (role: student) → MainLayout
 *   /teacher/*           → ProtectedRoute (role: teacher) → MainLayout
 *   /admin/*             → ProtectedRoute (role: admin)   → MainLayout
 */
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

// Contexts
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Route guard
import ProtectedRoute from './routes/ProtectedRoute';

// Layout
import MainLayout from './components/layout/MainLayout';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import UnauthorizedPage from './pages/auth/UnauthorizedPage';

// Student pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentCourses from './pages/student/StudentCourses';
import CourseDetail from './pages/student/CourseDetail';
import StudentAssignments from './pages/student/StudentAssignments';
import StudentGrades from './pages/student/StudentGrades';
import StudentProfile from './pages/student/StudentProfile';

// Teacher pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherCourses from './pages/teacher/TeacherCourses';
import CreateCourse from './pages/teacher/CreateCourse';
import TeacherAssignments from './pages/teacher/TeacherAssignments';
import TeacherSubmissions from './pages/teacher/TeacherSubmissions';
import TeacherProfile from './pages/teacher/TeacherProfile';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminCourses from './pages/admin/AdminCourses';
import AdminReports from './pages/admin/AdminReports';
import AdminProfile from './pages/admin/AdminProfile';

// Global MUI theme – Moodle Boost-inspired
const theme = createTheme({
  palette: {
    primary:   { main: '#0073e6', light: '#4da6ff', dark: '#0052a3', contrastText: '#fff' },
    secondary: { main: '#f98012', light: '#ffb347', dark: '#cc6400', contrastText: '#fff' },
    success:   { main: '#00875a', light: '#57d9a3', dark: '#006644' },
    warning:   { main: '#ff8b00', light: '#ffe380', dark: '#cc7000' },
    error:     { main: '#de350b', light: '#ff8f73', dark: '#bf2600' },
    background: { default: '#f4f6f9', paper: '#ffffff' },
    text:       { primary: '#172b4d', secondary: '#6b778c' },
    divider:    '#dfe1e6',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", "Arial", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    button: { fontWeight: 600, letterSpacing: 0 },
  },
  shape: { borderRadius: 6 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600, borderRadius: 6 },
        contained: { boxShadow: 'none', '&:hover': { boxShadow: '0 2px 8px rgba(0,115,230,0.3)' } },
        outlined: { borderWidth: '1.5px', '&:hover': { borderWidth: '1.5px' } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: '0 1px 4px rgba(0,0,0,0.08)', border: '1px solid #e8ecf0', borderRadius: 8 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
        elevation1: { boxShadow: '0 1px 4px rgba(0,0,0,0.08)', border: '1px solid #e8ecf0' },
        elevation2: { boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, fontSize: '0.72rem' },
        sizeSmall: { height: 22 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { padding: '10px 16px', borderColor: '#f0f0f0' },
        head: { fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' },
      },
    },
    MuiTextField: {
      defaultProps: { size: 'small' },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 12, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 4, height: 6 },
      },
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />

              {/* Student routes */}
              <Route element={<ProtectedRoute allowedRoles={['student']} />}>
                <Route element={<MainLayout />}>
                  <Route path="/student/dashboard"         element={<StudentDashboard />} />
                  <Route path="/student/courses"           element={<StudentCourses />} />
                  <Route path="/student/courses/:courseId" element={<CourseDetail />} />
                  <Route path="/student/assignments"       element={<StudentAssignments />} />
                  <Route path="/student/grades"            element={<StudentGrades />} />
                  <Route path="/student/profile"           element={<StudentProfile />} />
                </Route>
              </Route>

              {/* Teacher routes */}
              <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
                <Route element={<MainLayout />}>
                  <Route path="/teacher/dashboard"     element={<TeacherDashboard />} />
                  <Route path="/teacher/courses"       element={<TeacherCourses />} />
                  <Route path="/teacher/create-course" element={<CreateCourse />} />
                  <Route path="/teacher/assignments"   element={<TeacherAssignments />} />
                  <Route path="/teacher/submissions"   element={<TeacherSubmissions />} />
                  <Route path="/teacher/profile"       element={<TeacherProfile />} />
                </Route>
              </Route>

              {/* Admin routes */}
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route element={<MainLayout />}>
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/users"     element={<AdminUsers />} />
                  <Route path="/admin/courses"   element={<AdminCourses />} />
                  <Route path="/admin/reports"   element={<AdminReports />} />
                  <Route path="/admin/profile"   element={<AdminProfile />} />
                </Route>
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
