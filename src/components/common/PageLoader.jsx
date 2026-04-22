/**
 * PageLoader – centered spinner for async loading states.
 */
import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

export default function PageLoader({ message = 'Loading...' }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
      <CircularProgress />
      <Typography variant="body2" color="text.secondary">{message}</Typography>
    </Box>
  );
}
