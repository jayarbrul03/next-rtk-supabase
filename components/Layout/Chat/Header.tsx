import React from 'react';
import { Box, Typography } from '@mui/material';

const Header: React.FC = () => {

  return (
    <Box sx={{ display: 'flex', justifyContent: 'right', padding: '10px 20px', backgroundColor: '#fff', borderBottom: '1px solid #ddd' }}>
      <Typography>Welcome chat room!</Typography>
    </Box>
  );
};

export default Header;
