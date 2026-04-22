/**
 * EmptyState – displayed when a list or section has no data.
 */
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

export default function EmptyState({ message = 'Nothing here yet.', icon }) {
  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        py: 7, px: 3, gap: 1.5,
        border: '1.5px dashed #dfe1e6', borderRadius: 3,
        bgcolor: '#fafbfc',
      }}
    >
      <Box sx={{ color: '#c1c7d0', mb: 0.5 }}>
        {icon || <InboxIcon sx={{ fontSize: 56 }} />}
      </Box>
      <Typography variant="body1" color="text.secondary" fontWeight={500}>{message}</Typography>
    </Paper>
  );
}
