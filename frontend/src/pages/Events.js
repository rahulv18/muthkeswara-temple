import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Fade,
  Chip,
  useTheme,
  CircularProgress,
} from '@mui/material';
import { Event, CalendarMonth } from '@mui/icons-material';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Events = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${API}/events`);
        setEvents(response.data.filter(e => e.active !== false));
      } catch (error) {
        console.error('Error fetching events:', error);
        // Fallback to translation data if API fails
        setEvents(t.events.festivals.map((festival, index) => ({
          id: index,
          name_en: festival.name,
          name_te: festival.name,
          name_hi: festival.name,
          date: festival.date,
          desc_en: festival.desc,
          desc_te: festival.desc,
          desc_hi: festival.desc,
        })));
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [t]);

  const getLocalizedName = (event) => {
    if (language === 'te') return event.name_te || event.name_en;
    if (language === 'hi') return event.name_hi || event.name_en;
    return event.name_en;
  };

  const getLocalizedDesc = (event) => {
    if (language === 'te') return event.desc_te || event.desc_en;
    if (language === 'hi') return event.desc_hi || event.desc_en;
    return event.desc_en;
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
            {t.events.title}
          </Typography>
        </Box>
      </Fade>

      <Grid container spacing={3}>
        {events.map((event, index) => (
          <Grid item xs={12} md={6} key={event.id}>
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
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Event sx={{ color: 'primary.main', mr: 1.5, fontSize: 28 }} />
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: 700 }}
                      >
                        {getLocalizedName(event)}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip
                    icon={<CalendarMonth sx={{ fontSize: 18 }} />}
                    label={event.date}
                    size="small"
                    sx={{
                      mb: 2,
                      bgcolor: theme.palette.mode === 'light' ? 'primary.light' : 'primary.dark',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  />
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {getLocalizedDesc(event)}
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

export default Events;
