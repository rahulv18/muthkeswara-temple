import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  TextField,
  Button,
  Fade,
  Alert,
  useTheme,
} from '@mui/material';
import { Place, Phone, Email, Send, Map, OpenInNew } from '@mui/icons-material';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Temple coordinates and address
const TEMPLE_LAT = 16.5062;
const TEMPLE_LNG = 80.6480;
const TEMPLE_ADDRESS = 'FCG2+257, Mothadaka, Andhra Pradesh, India';

const Contact = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const labels = {
    getDirections: {
      en: 'Get Directions',
      te: 'దిశలు పొందండి',
      hi: 'दिशा-निर्देश प्राप्त करें'
    },
    viewOnMap: {
      en: 'View on Google Maps',
      te: 'Google Maps లో చూడండి',
      hi: 'Google Maps पर देखें'
    },
    templeLocation: {
      en: 'Temple Location',
      te: 'దేవాలయ స్థానం',
      hi: 'मंदिर स्थान'
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await axios.post(`${API}/contacts`, formData);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error('Error submitting contact:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(TEMPLE_ADDRESS)}`;
    window.open(url, '_blank');
  };

  const getDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(TEMPLE_ADDRESS)}`;
    window.open(url, '_blank');
  };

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
            {t.contact.title}
          </Typography>
        </Box>
      </Fade>

      <Grid container spacing={4}>
        {/* Contact Info & Map */}
        <Grid item xs={12} md={5}>
          <Fade in timeout={1000}>
            <Card
              sx={{
                background: theme.palette.mode === 'light'
                  ? 'linear-gradient(135deg, #B35900 0%, #D35400 100%)'
                  : 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
                color: 'white',
                mb: 3,
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
                  {t.contact.address}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                  <Place sx={{ mr: 2, mt: 0.5 }} />
                  <Typography variant="body1" sx={{ opacity: 0.95 }}>
                    {t.templeName}<br />
                    FCG2+257, Mothadaka,<br />
                    Andhra Pradesh, India
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Phone sx={{ mr: 2 }} />
                  <Typography 
                    variant="body1" 
                    component="a" 
                    href="tel:+917815857447"
                    sx={{ 
                      opacity: 0.95, 
                      color: 'inherit', 
                      textDecoration: 'none',
                      '&:hover': { textDecoration: 'underline' }
                    }}
                  >
                    +91 7815857447
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Email sx={{ mr: 2 }} />
                  <Typography 
                    variant="body1" 
                    component="a"
                    href="mailto:info@mukteswaratemple.org"
                    sx={{ 
                      opacity: 0.95,
                      color: 'inherit',
                      textDecoration: 'none',
                      '&:hover': { textDecoration: 'underline' }
                    }}
                  >
                    info@mukteswaratemple.org
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Fade>

          {/* Google Maps Section */}
          <Fade in timeout={1200}>
            <Card
              sx={{
                background: theme.palette.mode === 'light'
                  ? 'rgba(255, 255, 255, 0.95)'
                  : 'rgba(22, 33, 62, 0.95)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: 0 }}>
                <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Map sx={{ color: 'primary.main', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {labels.templeLocation[language]}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Lat: {TEMPLE_LAT}, Long: {TEMPLE_LNG}
                  </Typography>
                </Box>
                
                {/* Embedded Google Map */}
                <Box sx={{ width: '100%', height: 250 }}>
                  <iframe
                    title="Temple Location"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(TEMPLE_ADDRESS)}&zoom=17`}
                  />
                </Box>

                {/* Map Action Buttons */}
                <Box sx={{ p: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    startIcon={<OpenInNew />}
                    onClick={getDirections}
                    sx={{
                      flex: 1,
                      background: 'linear-gradient(135deg, #B35900 0%, #D35400 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #8B4513 0%, #B35900 100%)',
                      },
                    }}
                  >
                    {labels.getDirections[language]}
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Map />}
                    onClick={openGoogleMaps}
                    sx={{ flex: 1 }}
                  >
                    {labels.viewOnMap[language]}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Contact Form */}
        <Grid item xs={12} md={7}>
          <Fade in timeout={1400}>
            <Card
              sx={{
                height: '100%',
                background: theme.palette.mode === 'light'
                  ? 'rgba(255, 255, 255, 0.95)'
                  : 'rgba(22, 33, 62, 0.95)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
                  {t.contact.formTitle}
                </Typography>
                {success && (
                  <Alert severity="success" sx={{ mb: 3 }}>
                    {t.contact.success}
                  </Alert>
                )}
                {error && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                  </Alert>
                )}
                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label={t.contact.name}
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    sx={{ mb: 3 }}
                  />
                  <TextField
                    fullWidth
                    label={t.contact.emailLabel}
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    sx={{ mb: 3 }}
                  />
                  <TextField
                    fullWidth
                    label={t.contact.message}
                    name="message"
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    sx={{ mb: 3 }}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading}
                    endIcon={<Send />}
                    sx={{
                      px: 4,
                      background: 'linear-gradient(135deg, #B35900 0%, #D35400 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #8B4513 0%, #B35900 100%)',
                      },
                    }}
                  >
                    {loading ? 'Sending...' : t.contact.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Fade>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Contact;
