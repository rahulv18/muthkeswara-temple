import React from 'react';
import { Box, useTheme } from '@mui/material';
import Header from './Header';
import Footer from './Footer';

// Shiva and Parvathi seated on Nandi Bull - Divine image
const BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1763809677169-228eec15ff66?fm=jpg&q=80&w=1920&ixlib=rb-4.1.0';

const Layout = ({ children }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Background image with overlay */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${BACKGROUND_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          zIndex: -2,
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: theme.palette.mode === 'light'
            ? 'rgba(255, 248, 240, 0.88)'
            : 'rgba(26, 26, 46, 0.92)',
          zIndex: -1,
        }}
      />

      <Header />
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {children}
      </Box>
      
      <Footer />
    </Box>
  );
};

export default Layout;
