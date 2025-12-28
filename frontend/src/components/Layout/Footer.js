import React from 'react';
import { Box, Container, Typography, Link, Grid, useTheme } from '@mui/material';
import { Place, Phone, Email } from '@mui/icons-material';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        background: theme.palette.mode === 'light'
          ? 'linear-gradient(135deg, #B35900 0%, #8B4513 100%)'
          : 'linear-gradient(135deg, #1A1A2E 0%, #0F0F23 100%)',
        color: 'white',
        py: 4,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              {t.templeName}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
              <Place sx={{ fontSize: 20, mt: 0.3 }} />
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                FCG2+257, Mothadaka,<br />
                Andhra Pradesh, India
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Phone sx={{ fontSize: 20 }} />
              <Typography 
                variant="body2" 
                component="a"
                href="tel:+917815857447"
                sx={{ opacity: 0.9, color: 'inherit', textDecoration: 'none', '&:hover': { opacity: 1 } }}
              >
                +91 7815857447
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Email sx={{ fontSize: 20 }} />
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                info@mukteswaratemple.org
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/" color="inherit" sx={{ opacity: 0.9, textDecoration: 'none', '&:hover': { opacity: 1 } }}>
                {t.nav.home}
              </Link>
              <Link href="/about" color="inherit" sx={{ opacity: 0.9, textDecoration: 'none', '&:hover': { opacity: 1 } }}>
                {t.nav.about}
              </Link>
              <Link href="/prayerschedule" color="inherit" sx={{ opacity: 0.9, textDecoration: 'none', '&:hover': { opacity: 1 } }}>
                {t.nav.prayerSchedule}
              </Link>
              <Link href="/donation" color="inherit" sx={{ opacity: 0.9, textDecoration: 'none', '&:hover': { opacity: 1 } }}>
                {t.nav.donation}
              </Link>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Temple Hours
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
              Morning: 4:30 AM - 12:30 PM
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Evening: 4:00 PM - 9:00 PM
            </Typography>
          </Grid>
        </Grid>
        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.2)', mt: 4, pt: 3, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {t.footer.copyright}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
