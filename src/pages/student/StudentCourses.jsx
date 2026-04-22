/**
 * StudentCourses – lists all courses the student is enrolled in.
 */
import React, { useState } from 'react';
import { Grid, Typography, Box, InputBase, Paper, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByStudent } from '../../services/courseService';
import CourseCard from '../../components/common/CourseCard';
import EmptyState from '../../components/common/EmptyState';

export default function StudentCourses() {
  const { currentUser } = useAuth();
  const { courses } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const myCourses = getCoursesByStudent(courses, currentUser.id);
  const filtered = myCourses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>My Courses</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {myCourses.length} course{myCourses.length !== 1 ? 's' : ''} enrolled
          </Typography>
        </Box>

        {/* Search */}
        <Box
          sx={{
            display: 'flex', alignItems: 'center', gap: 1,
            bgcolor: 'white', border: '1.5px solid #e8ecf0', borderRadius: 2,
            px: 1.5, py: 0.6, width: 240,
            '&:focus-within': { borderColor: 'primary.main' },
          }}
        >
          <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
          <InputBase
            placeholder="Search courses…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ fontSize: '0.85rem', flexGrow: 1 }}
          />
        </Box>
      </Box>

      {filtered.length === 0 ? (
        <EmptyState
          message={search ? 'No courses match your search.' : 'You have not been enrolled in any courses yet.'}
          icon={<MenuBookIcon sx={{ fontSize: 56 }} />}
        />
      ) : (
        <Grid container spacing={3}>
          {filtered.map((course, idx) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={course.id}>
              <CourseCard
                course={course}
                progress={[45, 72, 30, 88, 55, 20][idx % 6]}
                actionLabel="Open Course"
                onAction={(c) => navigate(`/student/courses/${c.id}`)}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
