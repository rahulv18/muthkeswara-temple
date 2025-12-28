import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Fade,
  useTheme,
  CircularProgress,
} from '@mui/material';
import { AccessTime } from '@mui/icons-material';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PrayerSchedule = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const [timings, setTimings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimings = async () => {
      try {
        const response = await axios.get(`${API}/prayer-timings`);
        setTimings(response.data);
      } catch (error) {
        console.error('Error fetching prayer timings:', error);
        // Fallback to translation data if API fails
        setTimings(t.prayerSchedule.timings.map((timing, index) => ({
          id: index,
          name_en: timing.name,
          name_te: timing.name,
          name_hi: timing.name,
          time: timing.time,
          desc_en: timing.desc,
          desc_te: timing.desc,
          desc_hi: timing.desc,
        })));
      } finally {
        setLoading(false);
      }
    };
    fetchTimings();
  }, [t]);

  const getLocalizedName = (timing) => {
    if (language === 'te') return timing.name_te || timing.name_en;
    if (language === 'hi') return timing.name_hi || timing.name_en;
    return timing.name_en;
  };

  const getLocalizedDesc = (timing) => {
    if (language === 'te') return timing.desc_te || timing.desc_en;
    if (language === 'hi') return timing.desc_hi || timing.desc_en;
    return timing.desc_en;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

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
            {t.prayerSchedule.title}
          </Typography>
        </Box>
      </Fade>

      <Grid container spacing={3}>
        {timings.map((timing, index) => (
          <Grid item xs={12} sm={6} md={4} key={timing.id}>
            <Fade in timeout={800 + index * 100}>
              <Card
                sx={{
                  height: '100%',
                  background: theme.palette.mode === 'light'
                    ? 'rgba(255, 255, 255, 0.95)'
                    : 'rgba(22, 33, 62, 0.95)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(179, 89, 0, 0.1)' : 'rgba(244, 196, 48, 0.1)'}`,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <AccessTime sx={{ color: 'primary.main', mr: 1.5 }} />
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: 'primary.main',
                      }}
                    >
                      {timing.time}
                    </Typography>
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    {getLocalizedName(timing)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {getLocalizedDesc(timing)}
                  </Typography>
                </CardContent>
              </Card>
            </Fade>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default PrayerSchedule;
