from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'temple_db')]

# Create the main app
app = FastAPI(title="Temple Website API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== MODELS ====================

# Donation Models
class DonationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    amount: float
    purpose: str

class Donation(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    amount: float
    purpose: str
    status: str = "completed"
    createdAt: datetime = Field(default_factory=datetime.utcnow)

# Contact Models
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    read: bool = False
    createdAt: datetime = Field(default_factory=datetime.utcnow)

# Prayer Timing Models
class PrayerTimingCreate(BaseModel):
    name_en: str
    name_te: str
    name_hi: str
    time: str
    desc_en: str
    desc_te: str
    desc_hi: str
    order: int = 0

class PrayerTiming(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name_en: str
    name_te: str
    name_hi: str
    time: str
    desc_en: str
    desc_te: str
    desc_hi: str
    order: int = 0

class PrayerTimingUpdate(BaseModel):
    name_en: Optional[str] = None
    name_te: Optional[str] = None
    name_hi: Optional[str] = None
    time: Optional[str] = None
    desc_en: Optional[str] = None
    desc_te: Optional[str] = None
    desc_hi: Optional[str] = None
    order: Optional[int] = None

# Event Models
class EventCreate(BaseModel):
    name_en: str
    name_te: str
    name_hi: str
    date: str
    desc_en: str
    desc_te: str
    desc_hi: str
    active: bool = True

class Event(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name_en: str
    name_te: str
    name_hi: str
    date: str
    desc_en: str
    desc_te: str
    desc_hi: str
    active: bool = True

class EventUpdate(BaseModel):
    name_en: Optional[str] = None
    name_te: Optional[str] = None
    name_hi: Optional[str] = None
    date: Optional[str] = None
    desc_en: Optional[str] = None
    desc_te: Optional[str] = None
    desc_hi: Optional[str] = None
    active: Optional[bool] = None

# Gallery Models
class GalleryImageCreate(BaseModel):
    url: str
    title_en: str
    title_te: str = ""
    title_hi: str = ""
    order: int = 0

class GalleryImage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    url: str
    title_en: str
    title_te: str = ""
    title_hi: str = ""
    order: int = 0

class GalleryImageUpdate(BaseModel):
    url: Optional[str] = None
    title_en: Optional[str] = None
    title_te: Optional[str] = None
    title_hi: Optional[str] = None
    order: Optional[int] = None

# ==================== ROUTES ====================

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "Temple Website API", "status": "running"}

# ==================== DONATIONS ====================

@api_router.post("/donations", response_model=Donation)
async def create_donation(donation: DonationCreate):
    """Create a new donation record"""
    donation_obj = Donation(**donation.dict())
    await db.donations.insert_one(donation_obj.dict())
    logger.info(f"New donation: {donation_obj.amount} from {donation_obj.name}")
    return donation_obj

@api_router.get("/donations", response_model=List[Donation])
async def get_donations():
    """Get all donations (admin)"""
    donations = await db.donations.find().sort("createdAt", -1).to_list(1000)
    return [Donation(**d) for d in donations]

# ==================== CONTACTS ====================

@api_router.post("/contacts", response_model=Contact)
async def create_contact(contact: ContactCreate):
    """Submit a contact message"""
    contact_obj = Contact(**contact.dict())
    await db.contacts.insert_one(contact_obj.dict())
    logger.info(f"New contact message from {contact_obj.name}")
    return contact_obj

@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    """Get all contact messages (admin)"""
    contacts = await db.contacts.find().sort("createdAt", -1).to_list(1000)
    return [Contact(**c) for c in contacts]

@api_router.patch("/contacts/{contact_id}/read")
async def mark_contact_read(contact_id: str):
    """Mark a contact message as read"""
    result = await db.contacts.update_one(
        {"id": contact_id},
        {"$set": {"read": True}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"message": "Marked as read"}

# ==================== PRAYER TIMINGS ====================

@api_router.get("/prayer-timings", response_model=List[PrayerTiming])
async def get_prayer_timings():
    """Get all prayer timings"""
    timings = await db.prayer_timings.find().sort("order", 1).to_list(100)
    return [PrayerTiming(**t) for t in timings]

@api_router.post("/prayer-timings", response_model=PrayerTiming)
async def create_prayer_timing(timing: PrayerTimingCreate):
    """Create a new prayer timing (admin)"""
    timing_obj = PrayerTiming(**timing.dict())
    await db.prayer_timings.insert_one(timing_obj.dict())
    return timing_obj

@api_router.put("/prayer-timings/{timing_id}", response_model=PrayerTiming)
async def update_prayer_timing(timing_id: str, timing: PrayerTimingUpdate):
    """Update a prayer timing (admin)"""
    update_data = {k: v for k, v in timing.dict().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No update data provided")
    
    result = await db.prayer_timings.update_one(
        {"id": timing_id},
        {"$set": update_data}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Prayer timing not found")
    
    updated = await db.prayer_timings.find_one({"id": timing_id})
    return PrayerTiming(**updated)

@api_router.delete("/prayer-timings/{timing_id}")
async def delete_prayer_timing(timing_id: str):
    """Delete a prayer timing (admin)"""
    result = await db.prayer_timings.delete_one({"id": timing_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Prayer timing not found")
    return {"message": "Deleted successfully"}

# ==================== EVENTS ====================

@api_router.get("/events", response_model=List[Event])
async def get_events():
    """Get all events"""
    events = await db.events.find().to_list(100)
    return [Event(**e) for e in events]

@api_router.post("/events", response_model=Event)
async def create_event(event: EventCreate):
    """Create a new event (admin)"""
    event_obj = Event(**event.dict())
    await db.events.insert_one(event_obj.dict())
    return event_obj

@api_router.put("/events/{event_id}", response_model=Event)
async def update_event(event_id: str, event: EventUpdate):
    """Update an event (admin)"""
    update_data = {k: v for k, v in event.dict().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No update data provided")
    
    result = await db.events.update_one(
        {"id": event_id},
        {"$set": update_data}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Event not found")
    
    updated = await db.events.find_one({"id": event_id})
    return Event(**updated)

@api_router.delete("/events/{event_id}")
async def delete_event(event_id: str):
    """Delete an event (admin)"""
    result = await db.events.delete_one({"id": event_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Event not found")
    return {"message": "Deleted successfully"}

# ==================== GALLERY ====================

@api_router.get("/gallery", response_model=List[GalleryImage])
async def get_gallery():
    """Get all gallery images"""
    images = await db.gallery.find().sort("order", 1).to_list(100)
    return [GalleryImage(**img) for img in images]

@api_router.post("/gallery", response_model=GalleryImage)
async def create_gallery_image(image: GalleryImageCreate):
    """Add a new gallery image (admin)"""
    image_obj = GalleryImage(**image.dict())
    await db.gallery.insert_one(image_obj.dict())
    return image_obj

@api_router.put("/gallery/{image_id}", response_model=GalleryImage)
async def update_gallery_image(image_id: str, image: GalleryImageUpdate):
    """Update a gallery image (admin)"""
    update_data = {k: v for k, v in image.dict().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No update data provided")
    
    result = await db.gallery.update_one(
        {"id": image_id},
        {"$set": update_data}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Image not found")
    
    updated = await db.gallery.find_one({"id": image_id})
    return GalleryImage(**updated)

@api_router.delete("/gallery/{image_id}")
async def delete_gallery_image(image_id: str):
    """Delete a gallery image (admin)"""
    result = await db.gallery.delete_one({"id": image_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Image not found")
    return {"message": "Deleted successfully"}

# ==================== SEED DATA ====================

@api_router.post("/seed")
async def seed_database():
    """Seed database with initial data"""
    
    # Check if data already exists
    existing_timings = await db.prayer_timings.count_documents({})
    if existing_timings > 0:
        return {"message": "Database already seeded"}
    
    # Seed Prayer Timings
    prayer_timings = [
        {"id": str(uuid.uuid4()), "name_en": "Suprabhata Seva", "name_te": "సుప్రభాత సేవ", "name_hi": "सुप्रभात सेवा", "time": "4:30 AM", "desc_en": "Morning awakening ritual", "desc_te": "ఉదయం మేల్కొలుపు ఆచారం", "desc_hi": "सुबह जागरण अनुष्ठान", "order": 1},
        {"id": str(uuid.uuid4()), "name_en": "Abhishekam", "name_te": "అభిషేకం", "name_hi": "अभिषेक", "time": "5:00 AM", "desc_en": "Sacred bath to the deity", "desc_te": "దేవతకు పవిత్ర స్నానం", "desc_hi": "देवता को पवित्र स्नान", "order": 2},
        {"id": str(uuid.uuid4()), "name_en": "Morning Archana", "name_te": "ఉదయం అర్చన", "name_hi": "प्रातः अर्चना", "time": "6:00 AM", "desc_en": "Morning worship with flowers", "desc_te": "పుష్పాలతో ఉదయం పూజ", "desc_hi": "फूलों से सुबह की पूजा", "order": 3},
        {"id": str(uuid.uuid4()), "name_en": "Maha Naivedyam", "name_te": "మహా నైవేద్యం", "name_hi": "महा नैवेद्यम", "time": "11:30 AM", "desc_en": "Main offering of food", "desc_te": "ప్రధాన ఆహార నైవేద్యం", "desc_hi": "मुख्य भोग अर्पण", "order": 4},
        {"id": str(uuid.uuid4()), "name_en": "Afternoon Archana", "name_te": "మధ్యాహ్నం అర్చన", "name_hi": "दोपहर अर्चना", "time": "12:00 PM", "desc_en": "Midday worship", "desc_te": "మధ్యాహ్నం పూజ", "desc_hi": "दोपहर की पूजा", "order": 5},
        {"id": str(uuid.uuid4()), "name_en": "Evening Archana", "name_te": "సాయంత్రం అర్చన", "name_hi": "संध्या अर्चना", "time": "6:00 PM", "desc_en": "Evening worship", "desc_te": "సాయంత్రం పూజ", "desc_hi": "शाम की पूजा", "order": 6},
        {"id": str(uuid.uuid4()), "name_en": "Deeparadhana", "name_te": "దీపారాధన", "name_hi": "दीपाराधना", "time": "7:00 PM", "desc_en": "Lighting of sacred lamps", "desc_te": "పవిత్ర దీపాలు వెలిగించడం", "desc_hi": "पवित्र दीप जलाना", "order": 7},
        {"id": str(uuid.uuid4()), "name_en": "Ekanta Seva", "name_te": "ఏకాంత సేవ", "name_hi": "एकांत सेवा", "time": "8:30 PM", "desc_en": "Night rest ritual for the deity", "desc_te": "దేవతకు రాత్రి విశ్రాంతి ఆచారం", "desc_hi": "देवता के लिए रात्रि विश्राम अनुष्ठान", "order": 8},
    ]
    await db.prayer_timings.insert_many(prayer_timings)
    
    # Seed Events
    events = [
        {"id": str(uuid.uuid4()), "name_en": "Maha Shivaratri", "name_te": "మహా శివరాత్రి", "name_hi": "महा शिवरात्रि", "date": "February 26, 2025", "desc_en": "The great night of Lord Shiva - Night-long vigil and special poojas", "desc_te": "శివుని మహారాత్రి - రాత్రంతా జాగరణ మరియు ప్రత్యేక పూజలు", "desc_hi": "भगवान शिव की महान रात्रि - रात भर जागरण और विशेष पूजा", "active": True},
        {"id": str(uuid.uuid4()), "name_en": "Karthika Masam", "name_te": "కార్తీక మాసం", "name_hi": "कार्तिक मास", "date": "November 2025", "desc_en": "Month-long celebrations with daily Deepotsavam", "desc_te": "రోజువారీ దీపోత్సవంతో నెల రోజుల ఉత్సవాలు", "desc_hi": "दैनिक दीपोत्सव के साथ महीने भर का उत्सव", "active": True},
        {"id": str(uuid.uuid4()), "name_en": "Ugadi", "name_te": "ఉగాది", "name_hi": "उगादी", "date": "March 30, 2025", "desc_en": "Telugu New Year celebrations with special abhishekam", "desc_te": "ప్రత్యేక అభిషేకంతో తెలుగు నూతన సంవత్సర వేడుకలు", "desc_hi": "विशेष अभिषेक के साथ तेलुगु नव वर्ष समारोह", "active": True},
        {"id": str(uuid.uuid4()), "name_en": "Vinayaka Chavithi", "name_te": "వినాయక చవితి", "name_hi": "विनायक चतुर्थी", "date": "September 2025", "desc_en": "Lord Ganesha festival with elaborate decorations", "desc_te": "అలంకరణలతో గణేశ ఉత్సవం", "desc_hi": "सजावट के साथ गणेश उत्सव", "active": True},
        {"id": str(uuid.uuid4()), "name_en": "Navratri", "name_te": "నవరాత్రి", "name_hi": "नवरात्रि", "date": "October 2025", "desc_en": "Nine nights festival honoring Goddess Parvathi", "desc_te": "పార్వతీ దేవిని గౌరవించే తొమ్మిది రాత్రుల పండుగ", "desc_hi": "देवी पार्वती के सम्मान में नौ रातों का त्योहार", "active": True},
        {"id": str(uuid.uuid4()), "name_en": "Sankranti", "name_te": "సంక్రాంతి", "name_hi": "संक्रांति", "date": "January 14, 2026", "desc_en": "Harvest festival with special anna danam", "desc_te": "ప్రత్యేక అన్నదానంతో పంట పండుగ", "desc_hi": "विशेष अन्नदान के साथ फसल उत्सव", "active": True},
    ]
    await db.events.insert_many(events)
    
    # Seed Gallery
    gallery = [
        {"id": str(uuid.uuid4()), "url": "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400", "title_en": "Temple Entrance", "title_te": "దేవాలయ ప్రవేశం", "title_hi": "मंदिर प्रवेश", "order": 1},
        {"id": str(uuid.uuid4()), "url": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400", "title_en": "Shiva Lingam", "title_te": "శివలింగం", "title_hi": "शिवलिंग", "order": 2},
        {"id": str(uuid.uuid4()), "url": "https://images.unsplash.com/photo-1609947017029-53dc1c02fe95?w=400", "title_en": "Temple Architecture", "title_te": "దేవాలయ నిర్మాణం", "title_hi": "मंदिर वास्तुकला", "order": 3},
        {"id": str(uuid.uuid4()), "url": "https://images.unsplash.com/photo-1561559607-4d91fdfcc3c1?w=400", "title_en": "Festival Celebrations", "title_te": "పండుగ వేడుకలు", "title_hi": "उत्सव समारोह", "order": 4},
        {"id": str(uuid.uuid4()), "url": "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?w=400", "title_en": "Evening Aarti", "title_te": "సాయంత్రం ఆరతి", "title_hi": "शाम की आरती", "order": 5},
        {"id": str(uuid.uuid4()), "url": "https://images.unsplash.com/photo-1580137189272-c9379f8864fd?w=400", "title_en": "Temple Gardens", "title_te": "దేవాలయ తోటలు", "title_hi": "मंदिर उद्यान", "order": 6},
    ]
    await db.gallery.insert_many(gallery)
    
    logger.info("Database seeded successfully")
    return {"message": "Database seeded successfully"}

# Include the router
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
