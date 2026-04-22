/**
 * AdminCourses – Moodle-style admin course management.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, IconButton, Avatar, InputBase, Dialog,
  DialogTitle, DialogContent, DialogActions, Button,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import SchoolIcon from '@mui/icons-material/School';
import PeopleIcon from '@mui/icons-material/People';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useData } from '../../context/DataContext';
import EmptyState from '../../components/common/EmptyState';

const CATEGORY_COLORS = { Technology: '#0073e6', Business: '#f98012', Science: '#00875a', Language: '#6554c0', Health: '#de350b', Arts: '#ff8b00' };

export default function AdminCourses() {
  const { courses, deleteCourse } = useData();
  const [search, setSearch]       = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.teacherName?.toLowerCase().includes(search.toLowerCase()) ||
    c.category?.toLowerCase().includes(search.toLowerCase())
  );

  if (courses.length === 0) return <EmptyState message="No courses found." icon={<SchoolIcon sx={{ fontSize: 56 }} />} />;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>All Courses</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{courses.length} courses on the platform</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'white', border: '1.5px solid #e8ecf0', borderRadius: 2, px: 1.5, py: 0.6, width: 240, '&:focus-within': { borderColor: 'primary.main' } }}>
          <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
          <InputBase placeholder="Search courses…" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ fontSize: '0.85rem', flexGrow: 1 }} />
        </Box>
      </Box>

      <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2 }}>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f4f6f9' }}>
              <TableRow>
                {['Course', 'Category', 'Teacher', 'Students', 'Modules', 'Created', 'Action'].map((h) => (
                  <TableCell key={h}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>No courses found.</TableCell></TableRow>
              ) : (
                filtered.map((c) => {
                  const color = CATEGORY_COLORS[c.category] || '#0073e6';
                  return (
                    <TableRow key={c.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box sx={{ width: 36, height: 36, borderRadius: '8px', bgcolor: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <SchoolIcon sx={{ color, fontSize: 18 }} />
                          </Box>
                          <Typography variant="body2" fontWeight={600}>{c.title}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={c.category} size="small" sx={{ bgcolor: `${color}18`, color, fontWeight: 600, fontSize: '0.72rem' }} />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 26, height: 26, fontSize: '0.7rem', bgcolor: '#57d9a322', color: '#57d9a3', fontWeight: 700 }}>
                            {c.teacherName?.[0]}
                          </Avatar>
                          <Typography variant="body2">{c.teacherName}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <PeopleIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
                          <Typography variant="body2">{c.enrolledStudents.length}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <MenuBookIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
                          <Typography variant="body2">{c.modules.length}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell><Typography variant="body2">{c.createdAt}</Typography></TableCell>
                      <TableCell>
                        <IconButton size="small" color="error" onClick={() => setConfirmDelete(c)} sx={{ border: '1px solid #ffcdd2' }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Delete confirm */}
      <Dialog open={!!confirmDelete} onClose={() => setConfirmDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Delete Course?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">Are you sure you want to delete <strong>{confirmDelete?.title}</strong>? This cannot be undone.</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setConfirmDelete(null)} variant="outlined">Cancel</Button>
          <Button onClick={() => { deleteCourse(confirmDelete.id); setConfirmDelete(null); }} variant="contained" color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
