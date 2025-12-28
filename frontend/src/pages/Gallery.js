import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Fade,
  ImageList,
  ImageListItem,
  useTheme,
  useMediaQuery,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import { mockGalleryImages } from '../data/mockData';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Gallery = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await axios.get(`${API}/gallery`);
        setImages(response.data);
      } catch (error) {
        console.error('Error fetching gallery:', error);
        // Fallback to mock data
        setImages(mockGalleryImages.map(img => ({
          ...img,
          title_en: img.title,
          title_te: img.title,
          title_hi: img.title,
        })));
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const getLocalizedTitle = (image) => {
    if (language === 'te') return image.title_te || image.title_en || image.title;
    if (language === 'hi') return image.title_hi || image.title_en || image.title;
    return image.title_en || image.title;
  };

  const getCols = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 3;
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
            {t.gallery.title}
          </Typography>
        </Box>
      </Fade>

      <Fade in timeout={1000}>
        <Box
          sx={{
            background: theme.palette.mode === 'light'
              ? 'rgba(255, 255, 255, 0.9)'
              : 'rgba(22, 33, 62, 0.9)',
            borderRadius: 4,
            p: 3,
            backdropFilter: 'blur(10px)',
          }}
        >
          <ImageList cols={getCols()} gap={16}>
            {images.map((image) => (
              <ImageListItem
                key={image.id}
                sx={{
                  overflow: 'hidden',
                  borderRadius: 2,
                  '& img': {
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover img': {
                    transform: 'scale(1.05)',
                  },
                }}
              >
                <img
                  src={image.url}
                  alt={getLocalizedTitle(image)}
                  loading="lazy"
                  style={{
                    borderRadius: 8,
                    width: '100%',
                    height: 280,
                    objectFit: 'cover',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    p: 2,
                    borderRadius: '0 0 8px 8px',
                  }}
                >
                  <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 600 }}>
                    {getLocalizedTitle(image)}
                  </Typography>
                </Box>
              </ImageListItem>
            ))}
          </ImageList>
        </Box>
      </Fade>
    </Container>
  );
};

export default Gallery;
