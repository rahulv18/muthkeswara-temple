import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fade,
  useTheme,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Edit, Delete, Add, Refresh } from '@mui/icons-material';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const Admin = () => {
  const { t } = useLanguage();
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [dialogType, setDialogType] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Data states
  const [prayerTimings, setPrayerTimings] = useState([]);
  const [events, setEvents] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [donations, setDonations] = useState([]);
  const [gallery, setGallery] = useState([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [timingsRes, eventsRes, contactsRes, donationsRes, galleryRes] = await Promise.all([
        axios.get(`${API}/prayer-timings`),
        axios.get(`${API}/events`),
        axios.get(`${API}/contacts`),
        axios.get(`${API}/donations`),
        axios.get(`${API}/gallery`),
      ]);
      setPrayerTimings(timingsRes.data);
      setEvents(eventsRes.data);
      setContacts(contactsRes.data);
      setDonations(donationsRes.data);
      setGallery(galleryRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleAdd = (type) => {
    setDialogType(type);
    if (type === 'prayer') {
      setEditItem({ name_en: '', name_te: '', name_hi: '', time: '', desc_en: '', desc_te: '', desc_hi: '', order: 0 });
    } else if (type === 'event') {
      setEditItem({ name_en: '', name_te: '', name_hi: '', date: '', desc_en: '', desc_te: '', desc_hi: '' });
    } else if (type === 'gallery') {
      setEditItem({ url: '', title_en: '', title_te: '', title_hi: '', order: 0 });
    }
    setOpenDialog(true);
  };

  const handleEdit = (item, type) => {
    setEditItem({ ...item });
    setDialogType(type);
    setOpenDialog(true);
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      const endpoint = type === 'prayer' ? 'prayer-timings' : type === 'event' ? 'events' : 'gallery';
      await axios.delete(`${API}/${endpoint}/${id}`);
      fetchData();
    } catch (err) {
      console.error('Delete error:', err);
      setError('Failed to delete item');
    }
  };

  const handleSave = async () => {
    try {
      const isNew = !editItem.id;
      let endpoint = '';
      
      if (dialogType === 'prayer') {
        endpoint = 'prayer-timings';
      } else if (dialogType === 'event') {
        endpoint = 'events';
      } else if (dialogType === 'gallery') {
        endpoint = 'gallery';
      }
      
      if (isNew) {
        await axios.post(`${API}/${endpoint}`, editItem);
      } else {
        await axios.put(`${API}/${endpoint}/${editItem.id}`, editItem);
      }
      
      setOpenDialog(false);
      setEditItem(null);
      fetchData();
    } catch (err) {
      console.error('Save error:', err);
      setError('Failed to save item');
    }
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
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 700, color: 'primary.main' }}>
            {t.admin.title}
          </Typography>
          <Button startIcon={<Refresh />} onClick={fetchData} variant="outlined">
            Refresh
          </Button>
        </Box>
      </Fade>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Card
        sx={{
          background: theme.palette.mode === 'light'
            ? 'rgba(255, 255, 255, 0.95)'
            : 'rgba(22, 33, 62, 0.95)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <CardContent>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label={t.admin.prayerTimings} />
            <Tab label={t.admin.events} />
            <Tab label={t.admin.contacts} />
            <Tab label={t.admin.donations} />
            <Tab label={t.admin.gallery} />
          </Tabs>

          {/* Prayer Timings Tab */}
          <TabPanel value={tabValue} index={0}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
              <Button variant="contained" startIcon={<Add />} onClick={() => handleAdd('prayer')}>
                {t.admin.add}
              </Button>
            </Box>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name (EN)</TableCell>
                    <TableCell>Time</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {prayerTimings.map((timing) => (
                    <TableRow key={timing.id}>
                      <TableCell>{timing.name_en}</TableCell>
                      <TableCell>{timing.time}</TableCell>
                      <TableCell>{timing.desc_en}</TableCell>
                      <TableCell align="right">
                        <IconButton onClick={() => handleEdit(timing, 'prayer')} color="primary">
                          <Edit />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(timing.id, 'prayer')} color="error">
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Events Tab */}
          <TabPanel value={tabValue} index={1}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
              <Button variant="contained" startIcon={<Add />} onClick={() => handleAdd('event')}>
                {t.admin.add}
              </Button>
            </Box>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name (EN)</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {events.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>{event.name_en}</TableCell>
                      <TableCell>{event.date}</TableCell>
                      <TableCell>{event.desc_en}</TableCell>
                      <TableCell align="right">
                        <IconButton onClick={() => handleEdit(event, 'event')} color="primary">
                          <Edit />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(event.id, 'event')} color="error">
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Contacts Tab */}
          <TabPanel value={tabValue} index={2}>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Message</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {contacts.map((contact) => (
                    <TableRow key={contact.id}>
                      <TableCell>{contact.name}</TableCell>
                      <TableCell>{contact.email}</TableCell>
                      <TableCell>{contact.message}</TableCell>
                      <TableCell>{new Date(contact.createdAt).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Donations Tab */}
          <TabPanel value={tabValue} index={3}>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Donor</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Purpose</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {donations.map((donation) => (
                    <TableRow key={donation.id}>
                      <TableCell>{donation.name}</TableCell>
                      <TableCell>₹{donation.amount.toLocaleString()}</TableCell>
                      <TableCell>{donation.purpose}</TableCell>
                      <TableCell>{new Date(donation.createdAt).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Gallery Tab */}
          <TabPanel value={tabValue} index={4}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
              <Button variant="contained" startIcon={<Add />} onClick={() => handleAdd('gallery')}>
                {t.admin.add}
              </Button>
            </Box>
            <Grid container spacing={2}>
              {gallery.map((image) => (
                <Grid item xs={12} sm={6} md={4} key={image.id}>
                  <Card>
                    <img
                      src={image.url}
                      alt={image.title_en}
                      style={{ width: '100%', height: 200, objectFit: 'cover' }}
                    />
                    <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1 }}>
                      <Typography variant="subtitle2">{image.title_en}</Typography>
                      <Box>
                        <IconButton size="small" color="primary" onClick={() => handleEdit(image, 'gallery')}>
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDelete(image.id, 'gallery')}>
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </TabPanel>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>{editItem?.id ? t.admin.edit : t.admin.add}</DialogTitle>
        <DialogContent>
          {editItem && (
            <Box sx={{ pt: 2 }}>
              {(dialogType === 'prayer' || dialogType === 'event') && (
                <>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Name (English)"
                        value={editItem.name_en || ''}
                        onChange={(e) => setEditItem({ ...editItem, name_en: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Name (Telugu)"
                        value={editItem.name_te || ''}
                        onChange={(e) => setEditItem({ ...editItem, name_te: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Name (Hindi)"
                        value={editItem.name_hi || ''}
                        onChange={(e) => setEditItem({ ...editItem, name_hi: e.target.value })}
                      />
                    </Grid>
                  </Grid>
                  <Box sx={{ mt: 2 }}>
                    <TextField
                      fullWidth
                      label={dialogType === 'prayer' ? 'Time' : 'Date'}
                      value={dialogType === 'prayer' ? (editItem.time || '') : (editItem.date || '')}
                      onChange={(e) => setEditItem({ 
                        ...editItem, 
                        [dialogType === 'prayer' ? 'time' : 'date']: e.target.value 
                      })}
                    />
                  </Box>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Description (English)"
                        multiline
                        rows={2}
                        value={editItem.desc_en || ''}
                        onChange={(e) => setEditItem({ ...editItem, desc_en: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Description (Telugu)"
                        multiline
                        rows={2}
                        value={editItem.desc_te || ''}
                        onChange={(e) => setEditItem({ ...editItem, desc_te: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Description (Hindi)"
                        multiline
                        rows={2}
                        value={editItem.desc_hi || ''}
                        onChange={(e) => setEditItem({ ...editItem, desc_hi: e.target.value })}
                      />
                    </Grid>
                  </Grid>
                </>
              )}
              {dialogType === 'gallery' && (
                <>
                  <TextField
                    fullWidth
                    label="Image URL"
                    value={editItem.url || ''}
                    onChange={(e) => setEditItem({ ...editItem, url: e.target.value })}
                    sx={{ mb: 2 }}
                  />
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Title (English)"
                        value={editItem.title_en || ''}
                        onChange={(e) => setEditItem({ ...editItem, title_en: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Title (Telugu)"
                        value={editItem.title_te || ''}
                        onChange={(e) => setEditItem({ ...editItem, title_te: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Title (Hindi)"
                        value={editItem.title_hi || ''}
                        onChange={(e) => setEditItem({ ...editItem, title_hi: e.target.value })}
                      />
                    </Grid>
                  </Grid>
                </>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>{t.admin.cancel}</Button>
          <Button variant="contained" onClick={handleSave}>{t.admin.save}</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Admin;
