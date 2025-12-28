import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Fade,
  useTheme,
} from '@mui/material';
import {
  AccessTime,
  Celebration,
  Favorite,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
  const { t } = useLanguage();
  const theme = useTheme();

  const highlights = [
    {
      icon: <AccessTime sx={{ fontSize: 48 }} />,
      title: t.home.prayerTimings,
      description: t.home.prayerDesc,
      link: '/prayerschedule',
      color: theme.palette.primary.main,
    },
    {
      icon: <Celebration sx={{ fontSize: 48 }} />,
      title: t.home.festivals,
      description: t.home.festivalDesc,
      link: '/events',
      color: '#E67E22',
    },
    {
      icon: <Favorite sx={{ fontSize: 48 }} />,
      title: t.home.charity,
      description: t.home.charityDesc,
      link: '/donation',
      color: '#C0392B',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          py: 8,
        }}
      >
        <Container maxWidth="md">
          <Fade in timeout={1000}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 800,
                  mb: 2,
                  color: 'primary.main',
                  textShadow: theme.palette.mode === 'light' 
                    ? '2px 2px 4px rgba(0,0,0,0.1)' 
                    : '2px 2px 4px rgba(0,0,0,0.5)',
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
                }}
              >
                {t.templeName}
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 4,
                  color: 'text.secondary',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' },
                }}
              >
                {t.home.heroQuote}
              </Typography>
              <Button
                component={Link}
                to="/donation"
                variant="contained"
                size="large"
                sx={{
                  px: 6,
                  py: 2,
                  fontSize: '1.1rem',
                  background: 'linear-gradient(135deg, #B35900 0%, #D35400 100%)',
                  boxShadow: '0 8px 30px rgba(179, 89, 0, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #8B4513 0%, #B35900 100%)',
                  },
                }}
              >
                {t.home.donateNow}
              </Button>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Highlights Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {highlights.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Fade in timeout={1000 + index * 200}>
                <Card
                  component={Link}
                  to={item.link}
                  sx={{
                    height: '100%',
                    textDecoration: 'none',
                    background: theme.palette.mode === 'light'
                      ? 'rgba(255, 255, 255, 0.9)'
                      : 'rgba(22, 33, 62, 0.9)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(179, 89, 0, 0.1)' : 'rgba(244, 196, 48, 0.1)'}`,
                    cursor: 'pointer',
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', py: 5 }}>
                    <Box
                      sx={{
                        mb: 3,
                        color: item.color,
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{ fontWeight: 700, mb: 2 }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Fade>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Temple Info Section */}
      <Box
        sx={{
          py: 8,
          background: theme.palette.mode === 'light'
            ? 'rgba(179, 89, 0, 0.05)'
            : 'rgba(244, 196, 48, 0.05)',
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 3, color: 'primary.main' }}>
              {t.location}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              {t.coordinates}
            </Typography>
            <Button
              component={Link}
              to="/about"
              variant="outlined"
              size="large"
              sx={{ mt: 2 }}
            >
              {t.nav.about}
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
