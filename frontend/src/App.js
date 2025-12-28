import React, { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, CircularProgress, Box } from '@mui/material';
import { LanguageProvider } from './context/LanguageContext';
import { getCustomTheme } from './theme/theme';
import Layout from './components/Layout/Layout';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Events = lazy(() => import('./pages/Events'));
const PrayerSchedule = lazy(() => import('./pages/PrayerSchedule'));
const Contact = lazy(() => import('./pages/Contact'));
const Donation = lazy(() => import('./pages/Donation'));
const Admin = lazy(() => import('./pages/Admin'));

// Loading component
const LoadingFallback = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '50vh',
    }}
  >
    <CircularProgress color="primary" />
  </Box>
);

// Sunrise/Sunset API for theme switching
const SUNRISE_SUNSET_API = 'https://api.sunrise-sunset.org/json?lat=16.5062&lng=80.6480&formatted=0';

function App() {
  const [mode, setMode] = useState('light');

  useEffect(() => {
    const fetchSunriseSunset = async () => {
      try {
        const response = await fetch(SUNRISE_SUNSET_API);
        const data = await response.json();
        
        if (data.status === 'OK') {
          const now = new Date();
          const sunrise = new Date(data.results.sunrise);
          const sunset = new Date(data.results.sunset);
          
          // Set theme based on current time
          if (now >= sunrise && now < sunset) {
            setMode('light');
          } else {
            setMode('dark');
          }
        }
      } catch (error) {
        console.error('Error fetching sunrise/sunset data:', error);
        // Default to light mode if API fails
        const hour = new Date().getHours();
        setMode(hour >= 6 && hour < 18 ? 'light' : 'dark');
      }
    };

    fetchSunriseSunset();
    
    // Check every hour
    const interval = setInterval(fetchSunriseSunset, 3600000);
    return () => clearInterval(interval);
  }, []);

  const theme = getCustomTheme(mode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LanguageProvider>
        <BrowserRouter>
          <Layout>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/events" element={<Events />} />
                <Route path="/prayerschedule" element={<PrayerSchedule />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/donation" element={<Donation />} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
