/**
 * TeacherCourses – Moodle-style course management.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Grid, Paper, Button, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, IconButton, Chip, Alert, Avatar, Divider,
  List, ListItem, ListItemIcon, ListItemText, Select, MenuItem, FormControl, InputLabel,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SchoolIcon from '@mui/icons-material/School';
import PeopleIcon from '@mui/icons-material/People';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlined';
import FolderIcon from '@mui/icons-material/Folder';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import LinkIcon from '@mui/icons-material/Link';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { getCoursesByTeacher } from '../../services/courseService';
import EmptyState from '../../components/common/EmptyState';

const CATEGORY_COLORS = { Technology: '#0073e6', Business: '#f98012', Science: '#00875a', Language: '#6554c0', Health: '#de350b', Arts: '#ff8b00' };

const resIcon = {
  pdf:   <PictureAsPdfIcon sx={{ fontSize: 16, color: '#de350b' }} />,
  link:  <LinkIcon sx={{ fontSize: 16, color: '#00875a' }} />,
  video: <PlayCircleIcon sx={{ fontSize: 16, color: '#0073e6' }} />,
};

const emptyRes = { name: '', type: 'pdf', url: '', description: '' };

export default function TeacherCourses() {
  const { currentUser } = useAuth();
  const { courses, updateCourse, deleteCourse, addCourseResource, deleteCourseResource } = useData();
  const navigate = useNavigate();
  const myCourses = getCoursesByTeacher(courses, currentUser.id);

  const [editOpen, setEditOpen]         = useState(false);
  const [deleteOpen, setDeleteOpen]     = useState(false);
  const [resourceOpen, setResourceOpen] = useState(false);
  const [selected, setSelected]         = useState(null);
  const [form, setForm]                 = useState({});
  const [saved, setSaved]               = useState(false);
  const [newRes, setNewRes]             = useState(emptyRes);
  const [resAdded, setResAdded]         = useState(false);

  const handleEdit = (course) => {
    setSelected(course);
    setForm({ title: course.title, description: course.description, category: course.category });
    setSaved(false);
    setEditOpen(true);
  };

  const handleSave = () => {
    updateCourse(selected.id, form);
    setSaved(true);
    setTimeout(() => setEditOpen(false), 900);
  };

  const handleDelete = () => {
    deleteCourse(selected.id);
    setDeleteOpen(false);
  };

  const handleOpenResources = (course) => {
    setSelected(course);
    setNewRes(emptyRes);
    setResAdded(false);
    setResourceOpen(true);
  };

  const handleAddResource = () => {
    if (!newRes.name.trim() || !newRes.url.trim()) return;
    addCourseResource(selected.id, newRes);
    setNewRes(emptyRes);
    setResAdded(true);
    setTimeout(() => setResAdded(false), 2000);
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>My Courses</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {myCourses.length} course{myCourses.length !== 1 ? 's' : ''} you are teaching
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddCircleOutlineIcon />} onClick={() => navigate('/teacher/create-course')}>
          Create Course
        </Button>
      </Box>

      {myCourses.length === 0 ? (
        <EmptyState message="No courses yet. Create your first course!" icon={<SchoolIcon sx={{ fontSize: 56 }} />} />
      ) : (
        <Grid container spacing={2.5}>
          {myCourses.map((c) => {
            const color = CATEGORY_COLORS[c.category] || '#0073e6';
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={c.id}>
                <Paper
                  elevation={0}
                  sx={{ border: '1px solid #e8ecf0', borderRadius: 2, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.15s, box-shadow 0.15s', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' } }}
                >
                  {/* Color bar */}
                  <Box sx={{ height: 6, bgcolor: color }} />
                  <Box sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Chip label={c.category} size="small" sx={{ bgcolor: `${color}18`, color, fontWeight: 600, alignSelf: 'flex-start', mb: 1.5, fontSize: '0.72rem' }} />
                    <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: '1rem', lineHeight: 1.4 }}>{c.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, mb: 2 }}>
                      {c.description?.slice(0, 90)}{c.description?.length > 90 ? '…' : ''}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PeopleIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">{c.enrolledStudents.length} students</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <MenuBookIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">{c.modules.length} modules</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <FolderIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">{(c.resources || []).length} resources</Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button size="small" variant="outlined" startIcon={<EditIcon />} onClick={() => handleEdit(c)} sx={{ flex: 1 }}>
                        Edit
                      </Button>
                      <Button size="small" variant="outlined" color="secondary" startIcon={<UploadFileIcon />} onClick={() => handleOpenResources(c)} sx={{ flex: 1 }}>
                        Resources
                      </Button>
                      <IconButton size="small" color="error" onClick={() => { setSelected(c); setDeleteOpen(true); }} sx={{ border: '1px solid #ffcdd2' }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Edit dialog */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Edit Course</DialogTitle>
        <DialogContent>
          {saved && <Alert severity="success" sx={{ mb: 2 }}>Saved!</Alert>}
          <TextField fullWidth label="Title" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} margin="normal" />
          <TextField fullWidth label="Category" value={form.category || ''} onChange={(e) => setForm({ ...form, category: e.target.value })} margin="normal" />
          <TextField fullWidth label="Description" value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} margin="normal" multiline rows={3} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setEditOpen(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save Changes</Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Delete Course?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">Are you sure you want to delete <strong>{selected?.title}</strong>? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setDeleteOpen(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleDelete} variant="contained" color="error">Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Resources dialog */}
      <Dialog open={resourceOpen} onClose={() => setResourceOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
          <FolderIcon sx={{ color: '#f98012' }} /> Manage Resources — {selected?.title}
        </DialogTitle>
        <DialogContent dividers>
          {/* Add new resource */}
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>Add New Resource</Typography>
          {resAdded && <Alert severity="success" sx={{ mb: 1.5 }}>Resource added!</Alert>}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
            <TextField
              label="Resource Name" size="small" fullWidth
              value={newRes.name}
              onChange={(e) => setNewRes({ ...newRes, name: e.target.value })}
              placeholder="e.g. Lecture Slides Week 1"
            />
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Type</InputLabel>
                <Select value={newRes.type} label="Type" onChange={(e) => setNewRes({ ...newRes, type: e.target.value })}>
                  <MenuItem value="pdf">PDF / Document</MenuItem>
                  <MenuItem value="link">Link / Website</MenuItem>
                  <MenuItem value="video">Video</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="URL / Link" size="small" fullWidth
                value={newRes.url}
                onChange={(e) => setNewRes({ ...newRes, url: e.target.value })}
                placeholder="https://..."
              />
            </Box>
            <TextField
              label="Description (optional)" size="small" fullWidth
              value={newRes.description}
              onChange={(e) => setNewRes({ ...newRes, description: e.target.value })}
            />
            <Button
              variant="contained" startIcon={<UploadFileIcon />}
              onClick={handleAddResource}
              disabled={!newRes.name.trim() || !newRes.url.trim()}
              sx={{ alignSelf: 'flex-start' }}
            >
              Add Resource
            </Button>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Existing resources */}
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
            Current Resources ({(courses.find(c => c.id === selected?.id)?.resources || []).length})
          </Typography>
          {(courses.find(c => c.id === selected?.id)?.resources || []).length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 1 }}>No resources added yet.</Typography>
          ) : (
            <List dense disablePadding>
              {(courses.find(c => c.id === selected?.id)?.resources || []).map((res) => (
                <ListItem
                  key={res.id}
                  disablePadding
                  secondaryAction={
                    <IconButton size="small" color="error" onClick={() => deleteCourseResource(selected.id, res.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  }
                  sx={{ bgcolor: '#fafbfc', borderRadius: 1, mb: 0.5, px: 1.5, py: 0.5 }}
                >
                  <ListItemIcon sx={{ minWidth: 28 }}>{resIcon[res.type] || resIcon.link}</ListItemIcon>
                  <ListItemText
                    primary={res.name}
                    secondary={res.description || res.url}
                    primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 600 }}
                    secondaryTypographyProps={{ fontSize: '0.75rem', noWrap: true }}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setResourceOpen(false)} variant="contained">Done</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

