import { createTheme } from '@mui/material/styles';

export const getCustomTheme = (mode) => {
  return createTheme({
    palette: {
      mode,
      ...(mode === 'light'
        ? {
            primary: {
              main: '#B35900', // Saffron brown
              light: '#E67E22',
              dark: '#8B4513',
            },
            secondary: {
              main: '#C0392B',
              light: '#E74C3C',
              dark: '#922B21',
            },
            background: {
              default: '#FFF8F0',
              paper: '#FFFFFF',
            },
            text: {
              primary: '#2C1810',
              secondary: '#5D4037',
            },
          }
        : {
            primary: {
              main: '#F4C430', // Golden yellow
              light: '#FFD54F',
              dark: '#C79100',
            },
            secondary: {
              main: '#E67E22',
              light: '#F39C12',
              dark: '#D35400',
            },
            background: {
              default: '#1A1A2E',
              paper: '#16213E',
            },
            text: {
              primary: '#F5F5F5',
              secondary: '#B0B0B0',
            },
          }),
    },
    typography: {
      fontFamily: "'Poppins', 'Roboto', sans-serif",
      h1: {
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontWeight: 600,
      },
      h4: {
        fontWeight: 600,
      },
      h5: {
        fontWeight: 500,
      },
      h6: {
        fontWeight: 500,
      },
      body1: {
        lineHeight: 1.7,
      },
      body2: {
        lineHeight: 1.6,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: mode === 'light'
              ? '0 4px 20px rgba(0, 0, 0, 0.08)'
              : '0 4px 20px rgba(0, 0, 0, 0.3)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: mode === 'light'
                ? '0 8px 30px rgba(0, 0, 0, 0.12)'
                : '0 8px 30px rgba(0, 0, 0, 0.4)',
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
            padding: '10px 24px',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
            },
          },
          contained: {
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: mode === 'light'
              ? '0 2px 10px rgba(0, 0, 0, 0.1)'
              : '0 2px 10px rgba(0, 0, 0, 0.3)',
          },
        },
      },
    },
  });
};
