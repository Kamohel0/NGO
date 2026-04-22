/**
 * CourseCard – professional Moodle-style course tile with progress.
 */
import React from 'react';
import {
  Card, CardContent, CardActions, Typography,
  Chip, Button, Box, Avatar, LinearProgress,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const categoryColors = {
  Technology:    { bg: '#e8f0fe', color: '#1a56db' },
  Business:      { bg: '#fef3c7', color: '#92400e' },
  Science:       { bg: '#ecfdf5', color: '#065f46' },
  Health:        { bg: '#fff1f2', color: '#9f1239' },
  Arts:          { bg: '#f5f3ff', color: '#5b21b6' },
  Language:      { bg: '#fff7ed', color: '#9a3412' },
};

export default function CourseCard({ course, actionLabel, onAction, progress }) {
  const catStyle = categoryColors[course.category] || { bg: '#f1f5f9', color: '#475569' };
  const totalLessons = course.modules?.reduce((s, m) => s + (m.lessons?.length || 0), 0) || 0;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 2, display: 'flex', flexDirection: 'column', height: '100%',
        border: '1px solid #e8ecf0',
        transition: 'box-shadow 0.2s, transform 0.2s',
        '&:hover': { boxShadow: '0 6px 24px rgba(0,0,0,0.1)', transform: 'translateY(-2px)', borderColor: 'primary.main' },
      }}
    >
      {/* Header bar */}
      <Box
        sx={{
          height: 6,
          background: 'linear-gradient(90deg, #0073e6, #4da6ff)',
          borderRadius: '8px 8px 0 0',
        }}
      />

      <CardContent sx={{ flexGrow: 1, pt: 2 }}>
        {/* Category chip */}
        <Chip
          label={course.category}
          size="small"
          sx={{ mb: 1.5, bgcolor: catStyle.bg, color: catStyle.color, fontWeight: 700, fontSize: '0.68rem', height: 20, borderRadius: '4px' }}
        />

        {/* Title */}
        <Typography variant="subtitle1" fontWeight={700} color="text.primary" gutterBottom sx={{ lineHeight: 1.35 }}>
          {course.title}
        </Typography>

        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6, fontSize: '0.82rem' }}>
          {course.description?.slice(0, 90)}{course.description?.length > 90 ? '…' : ''}
        </Typography>

        {/* Meta info */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PeopleIcon sx={{ fontSize: 13, color: 'text.disabled' }} />
            <Typography variant="caption" color="text.secondary">{course.enrolledStudents?.length ?? 0} students</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <MenuBookIcon sx={{ fontSize: 13, color: 'text.disabled' }} />
            <Typography variant="caption" color="text.secondary">{totalLessons} lessons</Typography>
          </Box>
        </Box>

        {/* Teacher */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar sx={{ width: 22, height: 22, fontSize: '0.65rem', bgcolor: 'secondary.main', fontWeight: 700 }}>
            {course.teacherName?.[0]}
          </Avatar>
          <Typography variant="caption" color="text.secondary" fontWeight={500}>{course.teacherName}</Typography>
        </Box>

        {/* Progress bar (optional) */}
        {progress != null && (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>Progress</Typography>
              <Typography variant="caption" color="primary.main" fontWeight={700}>{progress}%</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{ height: 5, borderRadius: 3, bgcolor: '#e8ecf0', '& .MuiLinearProgress-bar': { borderRadius: 3 } }}
            />
          </Box>
        )}
      </CardContent>

      {actionLabel && (
        <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
          <Button variant="contained" size="small" fullWidth onClick={() => onAction(course)} sx={{ py: 0.8 }}>
            {actionLabel}
          </Button>
        </CardActions>
      )}
    </Card>
  );
}
