/**
 * AdminUsers – Moodle-style user management with CRUD.
 */
import React, { useState } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Button, IconButton, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, MenuItem, Alert, Avatar, InputBase,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import PeopleIcon from '@mui/icons-material/People';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

const ROLES = ['student', 'teacher', 'admin'];
const ROLE_COLORS = { student: '#4da6ff', teacher: '#57d9a3', admin: '#ff8f73' };

export default function AdminUsers() {
  const { userList, addUser, updateUser, deleteUser } = useData();
  const { currentUser } = useAuth();

  const [open, setOpen]             = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm]             = useState({ name: '', email: '', role: 'student', password: '' });
  const [errors, setErrors]         = useState({});
  const [saved, setSaved]           = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [search, setSearch]         = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const openCreate = () => { setEditTarget(null); setForm({ name: '', email: '', role: 'student', password: '' }); setErrors({}); setSaved(false); setOpen(true); };
  const openEdit = (user) => { setEditTarget(user); setForm({ name: user.name, email: user.email, role: user.role, password: '' }); setErrors({}); setSaved(false); setOpen(true); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required.';
    if (!form.email.includes('@')) e.email = 'Valid email required.';
    if (!editTarget && !form.password) e.password = 'Password required.';
    return e;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (editTarget) {
      updateUser(editTarget.id, { name: form.name, email: form.email, role: form.role });
    } else {
      addUser({ name: form.name, email: form.email, role: form.role, password: form.password });
    }
    setSaved(true);
    setTimeout(() => setOpen(false), 900);
  };

  const filtered = userList
    .filter((u) => roleFilter === 'all' || u.role === roleFilter)
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={800}>User Management</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{userList.length} users on the platform</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'white', border: '1.5px solid #e8ecf0', borderRadius: 2, px: 1.5, py: 0.6, width: 210, '&:focus-within': { borderColor: 'primary.main' } }}>
            <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <InputBase placeholder="Search users…" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ fontSize: '0.85rem', flexGrow: 1 }} />
          </Box>
          <TextField select size="small" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} sx={{ width: 130 }}>
            <MenuItem value="all">All Roles</MenuItem>
            {ROLES.map((r) => <MenuItem key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</MenuItem>)}
          </TextField>
          <Button startIcon={<AddIcon />} variant="contained" onClick={openCreate}>Add User</Button>
        </Box>
      </Box>

      <Paper elevation={0} sx={{ border: '1px solid #e8ecf0', borderRadius: 2 }}>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f4f6f9' }}>
              <TableRow>
                {['User', 'Email', 'Role', 'Joined', 'Actions'].map((h) => <TableCell key={h}>{h}</TableCell>)}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow><TableCell colSpan={5} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>No users found.</TableCell></TableRow>
              ) : (
                filtered.map((u) => {
                  const rc = ROLE_COLORS[u.role] || '#0073e6';
                  return (
                    <TableRow key={u.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ width: 34, height: 34, bgcolor: `${rc}22`, color: rc, fontSize: '0.85rem', fontWeight: 700 }}>
                            {u.avatar || u.name?.[0]}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600}>{u.name}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell><Typography variant="body2">{u.email}</Typography></TableCell>
                      <TableCell>
                        <Chip label={u.role} size="small" sx={{ bgcolor: `${rc}18`, color: rc, fontWeight: 700, fontSize: '0.72rem' }} />
                      </TableCell>
                      <TableCell><Typography variant="body2">{u.joinedAt}</Typography></TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <IconButton size="small" onClick={() => openEdit(u)} sx={{ color: 'primary.main' }}><EditIcon fontSize="small" /></IconButton>
                          <IconButton size="small" color="error" onClick={() => setConfirmDelete(u)} disabled={u.id === currentUser.id} sx={{ border: u.id !== currentUser.id ? '1px solid #ffcdd2' : 'none' }}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Create/Edit dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>{editTarget ? 'Edit User' : 'Create New User'}</DialogTitle>
        <DialogContent>
          {saved && <Alert severity="success" sx={{ mb: 2 }}>{editTarget ? 'User updated!' : 'User created!'}</Alert>}
          <TextField fullWidth label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} margin="normal" error={!!errors.name} helperText={errors.name} />
          <TextField fullWidth label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} margin="normal" error={!!errors.email} helperText={errors.email} />
          <TextField select fullWidth label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} margin="normal">
            {ROLES.map((r) => <MenuItem key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</MenuItem>)}
          </TextField>
          {!editTarget && (
            <TextField fullWidth label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} margin="normal" error={!!errors.password} helperText={errors.password} />
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleSave} variant="contained">{editTarget ? 'Save Changes' : 'Create User'}</Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirm */}
      <Dialog open={!!confirmDelete} onClose={() => setConfirmDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Delete User?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">Are you sure you want to delete <strong>{confirmDelete?.name}</strong>? This cannot be undone.</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setConfirmDelete(null)} variant="outlined">Cancel</Button>
          <Button onClick={() => { deleteUser(confirmDelete.id); setConfirmDelete(null); }} variant="contained" color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
