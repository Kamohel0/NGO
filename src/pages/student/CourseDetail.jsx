import React, { useState } from 'react';
import {
  Box, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Chip, Paper, Button, Breadcrumbs, Link, Divider, Avatar, LinearProgress,
  Tabs, Tab,
} from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import LinkIcon from '@mui/icons-material/Link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import PeopleIcon from '@mui/icons-material/People';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import DownloadIcon from '@mui/icons-material/Download';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import FolderIcon from '@mui/icons-material/Folder';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import EmptyState from '../../components/common/EmptyState';

const lessonIcon = {
  video: <PlayCircleIcon sx={{ fontSize: 16, color: '#0073e6' }} />,
  pdf:   <PictureAsPdfIcon sx={{ fontSize: 16, color: '#de350b' }} />,
  link:  <LinkIcon sx={{ fontSize: 16, color: '#00875a' }} />,
};

const resourceTypeConfig = {
  pdf:  { icon: <PictureAsPdfIcon />, color: '#de350b', bg: '#fff5f3', label: 'PDF', btnLabel: 'Download PDF', btnColor: 'error' },
  link: { icon: <LinkIcon />,        color: '#00875a', bg: '#f0fff8', label: 'Link', btnLabel: 'Open Link',    btnColor: 'success' },
  video:{ icon: <PlayCircleIcon />,  color: '#0073e6', bg: '#f0f4ff', label: 'Video', btnLabel: 'Watch',      btnColor: 'primary' },
};

export default function CourseDetail() {
  const { courseId } = useParams();
  const { courses } = useData();
  const navigate = useNavigate();
  const [activeLesson, setActiveLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [expandedModules, setExpandedModules] = useState(new Set([0]));
  const [contentTab, setContentTab] = useState(0); // 0 = lessons, 1 = resources

  const course = courses.find((c) => c.id === Number(courseId));
  if (!course) return <EmptyState message="Course not found." />;

  const totalLessons = course.modules.reduce((s, m) => s + m.lessons.length, 0);
  const progress = totalLessons > 0 ? Math.round((completedLessons.size / totalLessons) * 100) : 0;

  const toggleModule = (idx) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const markComplete = (lessonId) => {
    setCompletedLessons((prev) => new Set([...prev, lessonId]));
  };

  return (
    <Box>
      {/* Breadcrumb */}
      <Breadcrumbs sx={{ mb: 1.5 }}>
        <Link component={RouterLink} to="/student/courses" underline="hover" color="primary" sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
          My Courses
        </Link>
        <Typography color="text.primary" sx={{ fontSize: '0.875rem' }}>{course.title}</Typography>
      </Breadcrumbs>

      {/* Course hero */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 }, mb: 3, borderRadius: 2,
          background: 'linear-gradient(135deg, #1d2d50 0%, #0073e6 100%)',
          color: 'white', position: 'relative', overflow: 'hidden',
        }}
      >
        <Box sx={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.05)' }} />
        <Chip
          label={course.category}
          size="small"
          sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600, mb: 1.5, fontSize: '0.72rem' }}
        />
        <Typography variant="h5" fontWeight={800} gutterBottom>{course.title}</Typography>
        <Typography variant="body2" sx={{ opacity: 0.85, mb: 2, maxWidth: 700, lineHeight: 1.7 }}>
          {course.description}
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <Avatar sx={{ width: 24, height: 24, fontSize: '0.65rem', bgcolor: 'rgba(255,255,255,0.3)' }}>
              {course.teacherName?.[0]}
            </Avatar>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>{course.teacherName}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PeopleIcon sx={{ fontSize: 14, opacity: 0.8 }} />
            <Typography variant="caption" sx={{ opacity: 0.9 }}>{course.enrolledStudents?.length ?? 0} students</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <MenuBookIcon sx={{ fontSize: 14, opacity: 0.8 }} />
            <Typography variant="caption" sx={{ opacity: 0.9 }}>{totalLessons} lessons</Typography>
          </Box>
        </Box>

        {/* Progress */}
        <Box sx={{ mt: 2.5, maxWidth: 400 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>Your Progress</Typography>
            <Typography variant="caption" fontWeight={700}>{progress}%</Typography>
          </Box>
          <LinearProgress
            variant="determinate" value={progress}
            sx={{
              height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.2)',
              '& .MuiLinearProgress-bar': { bgcolor: '#57d9a3', borderRadius: 3 },
            }}
          />
        </Box>
      </Paper>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Course content sidebar */}
        <Box sx={{ width: { xs: '100%', md: 320 }, flexShrink: 0 }}>
          <Paper elevation={0} sx={{ borderRadius: 2, border: '1px solid #e8ecf0', overflow: 'hidden' }}>
            {/* Tabs: Content / Resources */}
            <Tabs
              value={contentTab}
              onChange={(_, v) => setContentTab(v)}
              variant="fullWidth"
              sx={{ borderBottom: '1px solid #e8ecf0', minHeight: 44, '& .MuiTab-root': { minHeight: 44, fontSize: '0.8rem', fontWeight: 600 } }}
            >
              <Tab label="Course Content" />
              <Tab label={`Resources (${(course.resources || []).length})`} />
            </Tabs>
            {contentTab === 0 && (
              <>
                <Box sx={{ px: 2.5, py: 1.5, bgcolor: '#f4f6f9', borderBottom: '1px solid #e8ecf0' }}>
                  <Typography variant="caption" color="text.secondary">
                    {completedLessons.size}/{totalLessons} lessons complete
                  </Typography>
                </Box>
                {course.modules.map((mod, modIdx) => (
              <Box key={mod.id}>
                <Box
                  onClick={() => toggleModule(modIdx)}
                  sx={{
                    px: 2.5, py: 1.5, cursor: 'pointer', bgcolor: expandedModules.has(modIdx) ? '#f8f9fb' : 'white',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderBottom: '1px solid #f0f0f0',
                    '&:hover': { bgcolor: '#f4f6f9' },
                  }}
                >
                  <Typography variant="body2" fontWeight={600} color="text.primary">{mod.title}</Typography>
                  {expandedModules.has(modIdx) ? <ExpandLessIcon sx={{ fontSize: 18, color: 'text.secondary' }} /> : <ExpandMoreIcon sx={{ fontSize: 18, color: 'text.secondary' }} />}
                </Box>
                {expandedModules.has(modIdx) && (
                  <List dense disablePadding>
                    {mod.lessons.map((lesson) => {
                      const done = completedLessons.has(lesson.id);
                      const active = activeLesson?.id === lesson.id;
                      return (
                        <ListItem key={lesson.id} disablePadding>
                          <ListItemButton
                            selected={active}
                            onClick={() => setActiveLesson(lesson)}
                            sx={{
                              pl: 3, pr: 2, py: 1,
                              borderLeft: active ? '3px solid #0073e6' : '3px solid transparent',
                              bgcolor: active ? 'rgba(0,115,230,0.06)' : 'transparent',
                              '&:hover': { bgcolor: active ? 'rgba(0,115,230,0.06)' : '#f8f9fb' },
                            }}
                          >
                            <ListItemIcon sx={{ minWidth: 28 }}>{lessonIcon[lesson.type] || <LinkIcon sx={{ fontSize: 16 }} />}</ListItemIcon>
                            <ListItemText
                              primary={lesson.title}
                              secondary={lesson.duration}
                              primaryTypographyProps={{ fontSize: '0.82rem', fontWeight: active ? 600 : 400, color: active ? 'primary.main' : 'text.primary' }}
                              secondaryTypographyProps={{ fontSize: '0.72rem' }}
                            />
                            {done && <CheckCircleIcon sx={{ fontSize: 14, color: 'success.main', ml: 0.5 }} />}
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                  </List>
                )}
                {modIdx < course.modules.length - 1 && <Divider />}
              </Box>
            ))}
              </>
            )}

            {contentTab === 1 && (
              <Box>
                {(course.resources || []).length === 0 ? (
                  <Box sx={{ p: 3, textAlign: 'center' }}>
                    <FolderIcon sx={{ fontSize: 40, color: '#c1c7d0', mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">No resources yet.</Typography>
                  </Box>
                ) : (
                  (course.resources || []).map((res, i) => {
                    const cfg = resourceTypeConfig[res.type] || resourceTypeConfig.link;
                    return (
                      <Box key={res.id} sx={{ px: 2.5, py: 1.5, borderBottom: i < (course.resources.length - 1) ? '1px solid #f0f0f0' : 'none', display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                        <Box sx={{ width: 32, height: 32, borderRadius: '8px', bgcolor: cfg.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, mt: 0.3 }}>
                          {React.cloneElement(cfg.icon, { sx: { fontSize: 16, color: cfg.color } })}
                        </Box>
                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                          <Typography variant="body2" fontWeight={600} noWrap>{res.name}</Typography>
                          {res.description && <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>{res.description}</Typography>}
                        </Box>
                        <Button
                          size="small"
                          variant="outlined"
                          color={cfg.btnColor}
                          href={res.url}
                          target="_blank"
                          endIcon={res.type === 'pdf' ? <DownloadIcon fontSize="small" /> : <OpenInNewIcon fontSize="small" />}
                          sx={{ flexShrink: 0, fontSize: '0.72rem', px: 1 }}
                        >
                          {res.type === 'pdf' ? 'Download' : 'Open'}
                        </Button>
                      </Box>
                    );
                  })
                )}
              </Box>
            )}
          </Paper>
        </Box>

        {/* Content viewer */}
        <Box sx={{ flexGrow: 1 }}>
          {activeLesson ? (
            <Paper elevation={0} sx={{ borderRadius: 2, border: '1px solid #e8ecf0', overflow: 'hidden' }}>
              {/* Lesson header */}
              <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid #e8ecf0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Chip
                    label={activeLesson.type}
                    size="small"
                    sx={{ mb: 0.8, textTransform: 'capitalize', bgcolor: '#f0f4ff', color: '#0052a3', fontWeight: 600 }}
                  />
                  <Typography variant="h6" fontWeight={700}>{activeLesson.title}</Typography>
                  {activeLesson.duration && (
                    <Typography variant="caption" color="text.secondary">{activeLesson.duration}</Typography>
                  )}
                </Box>
                {!completedLessons.has(activeLesson.id) && (
                  <Button
                    size="small" variant="outlined" color="success"
                    startIcon={<CheckCircleIcon />}
                    onClick={() => markComplete(activeLesson.id)}
                  >
                    Mark Complete
                  </Button>
                )}
                {completedLessons.has(activeLesson.id) && (
                  <Chip label="Completed" color="success" size="small" icon={<CheckCircleIcon />} />
                )}
              </Box>

              {/* Lesson content */}
              <Box sx={{ p: 3 }}>
                {activeLesson.type === 'video' && (
                  <Box sx={{ position: 'relative', paddingTop: '56.25%', borderRadius: 1, overflow: 'hidden', bgcolor: '#000' }}>
                    <iframe
                      title={activeLesson.title}
                      src={activeLesson.content}
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </Box>
                )}
                {activeLesson.type === 'pdf' && (
                  <Box sx={{ p: 4, bgcolor: '#fafbfc', borderRadius: 2, textAlign: 'center', border: '1.5px dashed #dfe1e6' }}>
                    <PictureAsPdfIcon sx={{ fontSize: 56, color: 'error.main', mb: 1 }} />
                    <Typography variant="body1" fontWeight={600} gutterBottom>PDF Document</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{activeLesson.content}</Typography>
                    <Button variant="contained" color="error" href={activeLesson.content} target="_blank">
                      Open PDF
                    </Button>
                  </Box>
                )}
                {activeLesson.type === 'link' && (
                  <Box sx={{ p: 4, bgcolor: '#f0fff8', borderRadius: 2, textAlign: 'center', border: '1.5px dashed #57d9a3' }}>
                    <LinkIcon sx={{ fontSize: 56, color: 'success.main', mb: 1 }} />
                    <Typography variant="body1" fontWeight={600} gutterBottom>External Resource</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{activeLesson.content}</Typography>
                    <Button variant="contained" color="success" href={activeLesson.content} target="_blank">
                      Open Link
                    </Button>
                  </Box>
                )}
              </Box>
            </Paper>
          ) : (
            <Paper
              elevation={0}
              sx={{
                borderRadius: 2, border: '1.5px dashed #dfe1e6', bgcolor: '#fafbfc',
                p: 6, textAlign: 'center',
              }}
            >
              <PlayCircleIcon sx={{ fontSize: 64, color: '#c1c7d0', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" fontWeight={600} gutterBottom>
                Select a lesson to start learning
              </Typography>
              <Typography variant="body2" color="text.disabled">
                Choose any topic from the course content on the left.
              </Typography>
            </Paper>
          )}
        </Box>
      </Box>
    </Box>
  );
}
