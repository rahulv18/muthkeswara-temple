# Mukteswara Temple Website

A modern, multilingual, responsive temple website for **Ganga Parvathi Sametha Mukteswara Swamy Temple**, Mothadaka Village, Guntur, Andhra Pradesh, India.

## Features

- 🌐 **Multilingual Support**: English, Telugu (తెలుగు), Hindi (हिंदी)
- 🌓 **Auto Theme**: Light/Dark mode based on sunrise/sunset API
- 🛕 **7 Pages**: Home, About, Gallery, Events, Prayer Schedule, Contact, Donation
- 👨‍💼 **Admin Panel**: Manage prayer timings, events, gallery, view contacts & donations
- 💳 **Payment Integration**: Google Pay, PhonePe, UPI with real bank details
- 🗺️ **Google Maps**: Integrated temple location with directions
- 📱 **Responsive Design**: Mobile, tablet & desktop support

## Tech Stack

- **Frontend**: React, Material UI (MUI), React Router
- **Backend**: FastAPI, Python
- **Database**: MongoDB
- **Styling**: Material UI Theme with Poppins font

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero section with temple info and highlights |
| About | `/about` | Temple history and deities information |
| Gallery | `/gallery` | Temple photo gallery |
| Events | `/events` | Upcoming festivals and events |
| Prayer Schedule | `/prayerschedule` | Daily seva timings |
| Contact | `/contact` | Contact form with Google Maps |
| Donation | `/donation` | Donation form with UPI/Bank details |
| Admin | `/admin` | Admin panel for content management |

## Temple Information

- **Temple**: Ganga Parvathi Sametha Mukteswara Swamy Temple
- **Location**: FCG2+257, Mothadaka, Andhra Pradesh, India
- **Phone**: +91 7815857447
- **Coordinates**: Lat: 16.5062, Long: 80.6480

## Bank Details for Donations

- **Account Name**: Sri Shirdi Sai Temple Trust
- **Bank**: Canara Bank
- **Account Number**: 2492101005984
- **IFSC Code**: CNRB0002492
- **Branch**: Chandramaulinagar, Guntur
- **UPI ID**: 34878383005984@cnrb

## Setup Instructions

### Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB

### Frontend Setup
```bash
cd frontend
yarn install
yarn start
```

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --port 8001
```

### Environment Variables

**Frontend** (`frontend/.env`):
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

**Backend** (`backend/.env`):
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=temple_db
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/prayer-timings` | Get prayer schedule |
| GET | `/api/events` | Get events/festivals |
| GET | `/api/gallery` | Get gallery images |
| POST | `/api/contacts` | Submit contact message |
| POST | `/api/donations` | Record donation |
| POST | `/api/seed` | Seed initial data |

## License

© 2025 Ganga Parvathi Sametha Mukteswara Swamy Temple. All Rights Reserved.
