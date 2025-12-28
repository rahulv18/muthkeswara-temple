import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Fade,
  useTheme,
} from '@mui/material';
import { HistoryEdu, TempleHindu } from '@mui/icons-material';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();
  const theme = useTheme();

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Fade in timeout={800}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              mb: 2,
            }}
          >
            {t.about.title}
          </Typography>
        </Box>
      </Fade>

      <Grid container spacing={4}>
        {/* History Section */}
        <Grid item xs={12}>
          <Fade in timeout={1000}>
            <Card
              sx={{
                background: theme.palette.mode === 'light'
                  ? 'rgba(255, 255, 255, 0.95)'
                  : 'rgba(22, 33, 62, 0.95)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <HistoryEdu sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {t.about.historyTitle}
                  </Typography>
                </Box>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 2, fontSize: '1.1rem' }}
                >
                  {t.about.historyContent}
                </Typography>
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Deities Section */}
        <Grid item xs={12}>
          <Fade in timeout={1200}>
            <Card
              sx={{
                background: theme.palette.mode === 'light'
                  ? 'rgba(255, 255, 255, 0.95)'
                  : 'rgba(22, 33, 62, 0.95)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <TempleHindu sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {t.about.deitiesTitle}
                  </Typography>
                </Box>
                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 2,
                        background: theme.palette.mode === 'light'
                          ? 'rgba(179, 89, 0, 0.05)'
                          : 'rgba(244, 196, 48, 0.05)',
                        border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(179, 89, 0, 0.2)' : 'rgba(244, 196, 48, 0.2)'}`,
                      }}
                    >
                      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}>
                        श्री मुक्तेश्वर स्वामी
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                        {t.about.mukteswaraDesc}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 2,
                        background: theme.palette.mode === 'light'
                          ? 'rgba(192, 57, 43, 0.05)'
                          : 'rgba(230, 126, 34, 0.05)',
                        border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(192, 57, 43, 0.2)' : 'rgba(230, 126, 34, 0.2)'}`,
                      }}
                    >
                      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, color: 'secondary.main' }}>
                        श्री गंगा पार्वती देवी
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                        {t.about.parvathiDesc}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Fade>
        </Grid>
      </Grid>
    </Container>
  );
};

export default About;
