import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  Container,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Language as LanguageIcon,
  Place as PlaceIcon,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const Header = () => {
  const { language, changeLanguage, t } = useLanguage();
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.gallery, path: '/gallery' },
    { label: t.nav.events, path: '/events' },
    { label: t.nav.prayerSchedule, path: '/prayerschedule' },
    { label: t.nav.contact, path: '/contact' },
    { label: t.nav.donation, path: '/donation' },
    { label: t.nav.admin, path: '/admin' },
  ];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'hi', label: 'हिंदी' },
  ];

  const handleLanguageClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLanguageClose = (code) => {
    if (code) {
      changeLanguage(code);
    }
    setAnchorEl(null);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          background: theme.palette.mode === 'light'
            ? 'linear-gradient(135deg, #B35900 0%, #8B4513 100%)'
            : 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
        }}
      >
        {/* Top bar with temple info */}
        <Box
          sx={{
            background: 'rgba(0,0,0,0.2)',
            py: 1,
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Container maxWidth="xl">
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <PlaceIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.8)' }} />
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                  {t.location}
                </Typography>
              </Box>
              <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.3)' }} />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                {t.coordinates}
              </Typography>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="xl">
          <Toolbar sx={{ py: 1 }}>
            {/* Mobile menu button */}
            {isMobile && (
              <IconButton
                color="inherit"
                onClick={() => setDrawerOpen(true)}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}

            {/* Temple name */}
            <Box sx={{ flexGrow: 1 }}>
              <Typography
                variant={isMobile ? 'subtitle1' : 'h6'}
                component={Link}
                to="/"
                sx={{
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: 700,
                  letterSpacing: '0.5px',
                }}
              >
                {t.templeName}
              </Typography>
            </Box>

            {/* Desktop navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
                {navItems.map((item) => (
                  <Button
                    key={item.path}
                    component={Link}
                    to={item.path}
                    sx={{
                      color: 'white',
                      fontWeight: isActive(item.path) ? 700 : 500,
                      borderBottom: isActive(item.path) ? '2px solid white' : 'none',
                      borderRadius: 0,
                      px: 1.5,
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Language selector */}
            <IconButton
              color="inherit"
              onClick={handleLanguageClick}
              sx={{
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 2,
                px: 1.5,
              }}
            >
              <LanguageIcon sx={{ mr: 0.5 }} />
              <Typography variant="body2">
                {language.toUpperCase()}
              </Typography>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => handleLanguageClose()}
            >
              {languages.map((lang) => (
                <MenuItem
                  key={lang.code}
                  onClick={() => handleLanguageClose(lang.code)}
                  selected={language === lang.code}
                >
                  {lang.label}
                </MenuItem>
              ))}
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: theme.palette.background.paper,
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
            {t.templeName}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {t.location}
          </Typography>
        </Box>
        <Divider />
        <List>
          {navItems.map((item) => (
            <ListItem
              key={item.path}
              component={Link}
              to={item.path}
              onClick={() => setDrawerOpen(false)}
              sx={{
                bgcolor: isActive(item.path) ? 'primary.light' : 'transparent',
                color: isActive(item.path) ? 'white' : 'text.primary',
                '&:hover': {
                  bgcolor: isActive(item.path) ? 'primary.light' : 'action.hover',
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Header;
