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
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import { 
  Favorite, 
  CreditCard, 
  AccountBalance, 
  QrCode2, 
  ContentCopy, 
  Close,
  PhoneAndroid,
  Payment,
} from '@mui/icons-material';
import { useLanguage } from '../context/LanguageContext';

const Donation = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', purpose: '' });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState('');
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);

  const amounts = [101, 501, 1001, 5001, 11001];

  // Bank Details
  const bankDetails = {
    accountName: {
      en: 'Sri Shirdi Sai Temple Trust',
      te: 'శ్రీ షిర్డిసాయి టెంపుల్ ట్రస్ట్',
      hi: 'श्री शिरडी साई टेम्पल ट्रस्ट'
    },
    bankName: {
      en: 'Canara Bank',
      te: 'కెనరా బ్యాంక్',
      hi: 'केनरा बैंक'
    },
    accountNumber: '2492101005984',
    ifscCode: 'CNRB0002492',
    branch: {
      en: 'Chandramaulinagar, Guntur',
      te: 'చంద్రమౌళినగర్, గుంటూరు',
      hi: 'चंद्रमौलीनगर, गुंटूर'
    },
    upiId: '34878383005984@cnrb'
  };

  const labels = {
    bankDetails: {
      en: 'Bank Account Details',
      te: 'బ్యాంకు ఖాతా వివరములు',
      hi: 'बैंक खाता विवरण'
    },
    accountName: {
      en: 'Account Name',
      te: 'ఖాతా పేరు',
      hi: 'खाता नाम'
    },
    bankName: {
      en: 'Bank Name',
      te: 'బ్యాంకు పేరు',
      hi: 'बैंक का नाम'
    },
    accountNumber: {
      en: 'Account Number',
      te: 'ఖాతా నెంబర్',
      hi: 'खाता संख्या'
    },
    ifscCode: {
      en: 'IFSC Code',
      te: 'ఐఎఫ్‌ఎస్‌సి',
      hi: 'IFSC कोड'
    },
    branch: {
      en: 'Branch',
      te: 'బ్రాంచ్',
      hi: 'शाखा'
    },
    upiPayment: {
      en: 'UPI Payment - Scan & Pay',
      te: 'UPI చెల్లింపు - స్కాన్ & పే',
      hi: 'UPI भुगतान - स्कैन और भुगतान करें'
    },
    upiId: {
      en: 'UPI ID',
      te: 'UPI ఐడి',
      hi: 'UPI आईडी'
    },
    copySuccess: {
      en: 'Copied!',
      te: 'కాపీ అయింది!',
      hi: 'कॉपी हो गया!'
    },
    onlineForm: {
      en: 'Online Donation Form',
      te: 'ఆన్‌లైన్ దానం ఫారం',
      hi: 'ऑनलाइन दान फॉर्म'
    },
    choosePayment: {
      en: 'Choose Payment Method',
      te: 'చెల్లింపు పద్ధతిని ఎంచుకోండి',
      hi: 'भुगतान विधि चुनें'
    },
    payVia: {
      en: 'Pay via',
      te: 'ద్వారా చెల్లించండి',
      hi: 'से भुगतान करें'
    },
    orScanQR: {
      en: 'Or Scan QR Code',
      te: 'లేదా QR కోడ్ స్కాన్ చేయండి',
      hi: 'या QR कोड स्कैन करें'
    },
    orBankTransfer: {
      en: 'Or Transfer via Bank',
      te: 'లేదా బ్యాంక్ ద్వారా బదిలీ చేయండి',
      hi: 'या बैंक के माध्यम से ट्रांसफर करें'
    }
  };

  const handleAmountChange = (event, newAmount) => {
    setSelectedAmount(newAmount);
    if (newAmount !== 'custom') {
      setCustomAmount('');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  const getFinalAmount = () => {
    if (selectedAmount === 'custom') return customAmount;
    return selectedAmount;
  };

  const handlePayNowClick = (e) => {
    e.preventDefault();
    if (!selectedAmount || (selectedAmount === 'custom' && !customAmount)) {
      return;
    }
    if (!formData.name || !formData.email || !formData.phone || !formData.purpose) {
      return;
    }
    setPaymentDialogOpen(true);
  };

  const saveAndPay = async (paymentMethod) => {
    setLoading(true);
    const amount = selectedAmount === 'custom' ? parseFloat(customAmount) : selectedAmount;
    
    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      await fetch(`${BACKEND_URL}/api/donations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, amount }),
      });
      
      // Generate UPI payment link
      const upiAmount = amount;
      const upiId = bankDetails.upiId;
      const payeeName = encodeURIComponent('Sri Shirdi Sai Temple Trust');
      const transactionNote = encodeURIComponent(`Temple Donation - ${formData.purpose}`);
      
      // UPI Deep Link format
      const upiLink = `upi://pay?pa=${upiId}&pn=${payeeName}&am=${upiAmount}&tn=${transactionNote}&cu=INR`;
      
      if (paymentMethod === 'gpay') {
        // Google Pay specific intent
        window.location.href = `gpay://upi/pay?pa=${upiId}&pn=${payeeName}&am=${upiAmount}&tn=${transactionNote}&cu=INR`;
        // Fallback to web
        setTimeout(() => {
          window.open(`https://pay.google.com/gp/v/save/${btoa(upiLink)}`, '_blank');
        }, 2000);
      } else if (paymentMethod === 'phonepe') {
        // PhonePe specific intent
        window.location.href = `phonepe://pay?pa=${upiId}&pn=${payeeName}&am=${upiAmount}&tn=${transactionNote}&cu=INR`;
        // Fallback
        setTimeout(() => {
          window.open(`https://phon.pe/`, '_blank');
        }, 2000);
      } else if (paymentMethod === 'upi') {
        // Generic UPI intent
        window.location.href = upiLink;
      }
      
      setSuccess(true);
      setPaymentDialogOpen(false);
      setFormData({ name: '', email: '', phone: '', purpose: '' });
      setSelectedAmount(null);
      setCustomAmount('');
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error('Error saving donation:', err);
    } finally {
      setLoading(false);
    }
  };

  const DetailRow = ({ label, value, copyable = false, field = '' }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, borderBottom: `1px solid ${theme.palette.divider}` }}>
      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {value}
        </Typography>
        {copyable && (
          <Button
            size="small"
            onClick={() => handleCopy(value, field)}
            sx={{ minWidth: 'auto', p: 0.5 }}
          >
            {copied === field ? (
              <Chip label={labels.copySuccess[language]} size="small" color="success" />
            ) : (
              <ContentCopy sx={{ fontSize: 18 }} />
            )}
          </Button>
        )}
      </Box>
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Fade in timeout={800}>
        <Box sx={{ textAlign: 'center', mb: 6 }}> 
          <Favorite sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              mb: 2,
            }}
          >
            {t.donation.title}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            {t.donation.description}
          </Typography>
        </Box>
      </Fade>

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {t.donation.success}
        </Alert>
      )}

      <Grid container spacing={4}>
        {/* Bank Details Card */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={1000}>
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
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <AccountBalance sx={{ color: 'primary.main', mr: 2, fontSize: 32 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {labels.bankDetails[language]}
                  </Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                  <DetailRow 
                    label={labels.accountName[language]} 
                    value={bankDetails.accountName[language]} 
                  />
                  <DetailRow 
                    label={labels.bankName[language]} 
                    value={bankDetails.bankName[language]} 
                  />
                  <DetailRow 
                    label={labels.accountNumber[language]} 
                    value={bankDetails.accountNumber}
                    copyable
                    field="account"
                  />
                  <DetailRow 
                    label={labels.ifscCode[language]} 
                    value={bankDetails.ifscCode}
                    copyable
                    field="ifsc"
                  />
                  <DetailRow 
                    label={labels.branch[language]} 
                    value={bankDetails.branch[language]} 
                  />
                </Box>

                <Divider sx={{ my: 3 }} />

                {/* UPI Section */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <QrCode2 sx={{ color: 'primary.main', mr: 2, fontSize: 32 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {labels.upiPayment[language]}
                  </Typography>
                </Box>

                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Box
                    sx={{
                      maxWidth: 280,
                      mx: 'auto',
                      borderRadius: 2,
                      overflow: 'hidden',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Box
                      component="img"
                      src="https://customer-assets.emergentagent.com/job_ganga-parvathi/artifacts/8eotq37l_image.png"
                      alt="UPI QR Code - Canara Bank"
                      sx={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        clipPath: 'inset(12% 5% 30% 5%)',
                        transform: 'scale(1.4)',
                        transformOrigin: 'center 30%',
                      }}
                    />
                  </Box>
                </Box>

                <DetailRow 
                  label={labels.upiId[language]} 
                  value={bankDetails.upiId}
                  copyable
                  field="upi"
                />

                <Box sx={{ mt: 3, textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    {language === 'te' 
                      ? 'GPay, PhonePe, Paytm, BHIM మరియు ఏదైనా UPI యాప్ ద్వారా చెల్లించండి'
                      : language === 'hi'
                      ? 'GPay, PhonePe, Paytm, BHIM और किसी भी UPI ऐप से भुगतान करें'
                      : 'Pay via GPay, PhonePe, Paytm, BHIM or any UPI app'}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Online Donation Form */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={1200}>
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
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <CreditCard sx={{ color: 'primary.main', mr: 2, fontSize: 32 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {labels.onlineForm[language]}
                  </Typography>
                </Box>

                <form onSubmit={handlePayNowClick}>
                  {/* Amount Selection */}
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Select Amount
                  </Typography>
                  <ToggleButtonGroup
                    value={selectedAmount}
                    exclusive
                    onChange={handleAmountChange}
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1,
                      mb: 3,
                      '& .MuiToggleButton-root': {
                        border: `2px solid ${theme.palette.primary.main}`,
                        borderRadius: '8px !important',
                        px: 2,
                        py: 1,
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        '&.Mui-selected': {
                          background: 'linear-gradient(135deg, #B35900 0%, #D35400 100%)',
                          color: 'white',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #8B4513 0%, #B35900 100%)',
                          },
                        },
                      },
                    }}
                  >
                    {amounts.map((amount) => (
                      <ToggleButton key={amount} value={amount}>
                        ₹{amount.toLocaleString()}
                      </ToggleButton>
                    ))}
                    <ToggleButton value="custom">
                      {t.donation.amounts[5]}
                    </ToggleButton>
                  </ToggleButtonGroup>

                  {selectedAmount === 'custom' && (
                    <TextField
                      fullWidth
                      label={t.donation.customAmount}
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      required
                      sx={{ mb: 3 }}
                      InputProps={{ startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography> }}
                    />
                  )}

                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label={t.donation.donorName}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label={t.donation.donorEmail}
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label={t.donation.donorPhone}
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth size="small">
                        <InputLabel>{t.donation.purpose}</InputLabel>
                        <Select
                          name="purpose"
                          value={formData.purpose}
                          label={t.donation.purpose}
                          onChange={handleChange}
                          required
                        >
                          {t.donation.purposes.map((purpose, index) => (
                            <MenuItem key={index} value={purpose}>
                              {purpose}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>

                  <Box sx={{ mt: 3, textAlign: 'center' }}>
                    {getFinalAmount() && (
                      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: 'primary.main' }}>
                        Total: ₹{Number(getFinalAmount()).toLocaleString()}
                      </Typography>
                    )}
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={loading || !selectedAmount || (selectedAmount === 'custom' && !customAmount)}
                      startIcon={<Payment />}
                      sx={{
                        px: 5,
                        py: 1.5,
                        background: 'linear-gradient(135deg, #B35900 0%, #D35400 100%)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #8B4513 0%, #B35900 100%)',
                        },
                      }}
                    >
                      {loading ? 'Processing...' : t.donation.payNow}
                    </Button>
                  </Box>
                </form>
              </CardContent>
            </Card>
          </Fade>
        </Grid>
      </Grid>

      {/* Payment Options Dialog */}
      <Dialog 
        open={paymentDialogOpen} 
        onClose={() => setPaymentDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {labels.choosePayment[language]}
          </Typography>
          <IconButton onClick={() => setPaymentDialogOpen(false)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
              ₹{Number(getFinalAmount()).toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formData.name} • {formData.purpose}
            </Typography>
          </Box>

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
            {labels.payVia[language]}
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            {/* Google Pay Button */}
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => saveAndPay('gpay')}
                sx={{
                  py: 2,
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                  borderColor: '#4285F4',
                  '&:hover': {
                    borderColor: '#4285F4',
                    bgcolor: 'rgba(66, 133, 244, 0.05)',
                  },
                }}
              >
                <Box
                  component="img"
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/512px-Google_Pay_Logo.svg.png"
                  alt="Google Pay"
                  sx={{ height: 32, objectFit: 'contain' }}
                />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>Google Pay</Typography>
              </Button>
            </Grid>

            {/* PhonePe Button */}
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => saveAndPay('phonepe')}
                sx={{
                  py: 2,
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                  borderColor: '#5F259F',
                  '&:hover': {
                    borderColor: '#5F259F',
                    bgcolor: 'rgba(95, 37, 159, 0.05)',
                  },
                }}
              >
                <Box
                  component="img"
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.svg/512px-PhonePe_Logo.svg.png"
                  alt="PhonePe"
                  sx={{ height: 32, objectFit: 'contain' }}
                />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>PhonePe</Typography>
              </Button>
            </Grid>

            {/* UPI Button */}
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => saveAndPay('upi')}
                sx={{
                  py: 2,
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                  borderColor: '#097969',
                  '&:hover': {
                    borderColor: '#097969',
                    bgcolor: 'rgba(9, 121, 105, 0.05)',
                  },
                }}
              >
                <PhoneAndroid sx={{ fontSize: 32, color: '#097969' }} />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>Other UPI</Typography>
              </Button>
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }}>
            <Chip label={labels.orScanQR[language]} size="small" />
          </Divider>

          {/* QR Code */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box
              sx={{
                maxWidth: 200,
                mx: 'auto',
                borderRadius: 2,
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Box
                component="img"
                src="https://customer-assets.emergentagent.com/job_ganga-parvathi/artifacts/8eotq37l_image.png"
                alt="UPI QR Code"
                sx={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  clipPath: 'inset(12% 5% 30% 5%)',
                  transform: 'scale(1.4)',
                  transformOrigin: 'center 30%',
                }}
              />
            </Box>
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                UPI ID: {bankDetails.upiId}
              </Typography>
              <IconButton size="small" onClick={() => handleCopy(bankDetails.upiId, 'dialog_upi')}>
                {copied === 'dialog_upi' ? (
                  <Chip label="✓" size="small" color="success" />
                ) : (
                  <ContentCopy sx={{ fontSize: 16 }} />
                )}
              </IconButton>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }}>
            <Chip label={labels.orBankTransfer[language]} size="small" />
          </Divider>

          {/* Bank Details */}
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2 }}>
            <Grid container spacing={1}>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">Account Name</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{bankDetails.accountName[language]}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">Bank</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{bankDetails.bankName[language]}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">Account No.</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{bankDetails.accountNumber}</Typography>
                  <IconButton size="small" onClick={() => handleCopy(bankDetails.accountNumber, 'dialog_acc')}>
                    <ContentCopy sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">IFSC</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{bankDetails.ifscCode}</Typography>
                  <IconButton size="small" onClick={() => handleCopy(bankDetails.ifscCode, 'dialog_ifsc')}>
                    <ContentCopy sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setPaymentDialogOpen(false)} variant="outlined">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Donation;
