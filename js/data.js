// js/data.js — All website data

const SERVICES = [
  { icon: "✈️", title: "Flights" },
  { icon: "🚆", title: "Train Tickets" },
  { icon: "🏨", title: "Hotels" },
  { icon: "🚕", title: "Cab Service" },
  { icon: "🌍", title: "Tour Packages" },
  { icon: "🧗", title: "Adventure" },
  { icon: "🧭", title: "Tour Guides" },
  { icon: "🎟️", title: "Activity Tickets" },
];

const DESTINATIONS = [
  {
    name: "Bali, Indonesia",
    tagline: "6N/7D from ₹55,000",
    price: "₹55K",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
  },
  {
    name: "Paris, France",
    tagline: "7N/8D from ₹1,20,000",
    price: "₹1.2L",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
  },
  {
    name: "Dubai, UAE",
    tagline: "5N/6D from ₹75,000",
    price: "₹75K",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
  },
  {
    name: "Maldives",
    tagline: "5N/6D from ₹95,000",
    price: "₹95K",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
  },
  {
    name: "Tokyo, Japan",
    tagline: "8N/9D from ₹1,50,000",
    price: "₹1.5L",
    img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
  },
  {
    name: "Goa, India",
    tagline: "4N/5D from ₹22,000",
    price: "₹22K",
    img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
  },
  {
    name: "Switzerland",
    tagline: "9N/10D from ₹1,80,000",
    price: "₹1.8L",
    img: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=600&q=80",
  },
  {
    name: "Santorini, Greece",
    tagline: "7N/8D from ₹1,30,000",
    price: "₹1.3L",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
  },
];

const HOTELS = [
  {
    name: "Alaya Resort Bali",
    location: "Bali, Indonesia",
    stars: "★★★★★",
    price: "₹12,000/night",
    img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
  },
  {
    name: "Overwater Villa",
    location: "Maldives",
    stars: "★★★★★",
    price: "₹35,000/night",
    img: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=600&q=80",
  },
  {
    name: "Burj Al Arab",
    location: "Dubai, UAE",
    stars: "★★★★★",
    price: "₹45,000/night",
    img: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80",
  },
  {
    name: "Santorini Suites",
    location: "Greece",
    stars: "★★★★",
    price: "₹18,000/night",
    img: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=600&q=80",
  },
  {
    name: "Shimla Mountain Resort",
    location: "Shimla, India",
    stars: "★★★★",
    price: "₹6,500/night",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
  },
  {
    name: "The Leela Goa",
    location: "Goa, India",
    stars: "★★★★★",
    price: "₹14,000/night",
    img: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80",
  },
  {
    name: "Delhi Heritage Hostel",
    location: "New Delhi, India",
    stars: "★★ Hostel",
    price: "₹800/night",
    img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80",
  },
  {
    name: "Varanasi River View",
    location: "Varanasi, India",
    stars: "★★★",
    price: "₹3,500/night",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
  },
];

const ADVENTURES = [
  {
    name: "Skydiving",
    location: "Mysore, Karnataka",
    level: "Extreme",
    price: "From ₹28,000",
    img: "https://images.unsplash.com/photo-1633555259271-12e0b41a7da5?w=600&q=80",
  },
  {
    name: "Scuba Diving",
    location: "Andaman Islands",
    level: "Beginner OK",
    price: "From ₹4,500",
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
  },
  {
    name: "Paragliding",
    location: "Bir Billing, HP",
    level: "Beginner OK",
    price: "From ₹2,500",
    img: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=600&q=80",
  },
  {
    name: "River Rafting",
    location: "Rishikesh",
    level: "Intermediate",
    price: "From ₹1,200",
    img: "https://images.unsplash.com/photo-1530866495561-82ef1f4e025d?w=600&q=80",
  },
  {
    name: "Himalayan Trek",
    location: "Kedarkantha",
    level: "Moderate",
    price: "From ₹8,500",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
  },
  {
    name: "Surfing",
    location: "Varkala, Kerala",
    level: "Beginner OK",
    price: "From ₹2,000",
    img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&q=80",
  },
  {
    name: "Bungee Jumping",
    location: "Rishikesh",
    level: "Extreme",
    price: "From ₹3,550",
    img: "https://images.unsplash.com/photo-1601933513793-409b5df4d348?w=600&q=80",
  },
  {
    name: "Rock Climbing",
    location: "Hampi, Karnataka",
    level: "Intermediate",
    price: "From ₹1,500",
    img: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=600&q=80",
  },
  {
    name: "Kayaking",
    location: "Alleppey, Kerala",
    level: "Beginner OK",
    price: "From ₹1,800",
    img: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&q=80",
  },
  {
    name: "Snorkeling",
    location: "Lakshadweep",
    level: "Beginner OK",
    price: "From ₹2,200",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
  },
  {
    name: "Zip Line",
    location: "Rishikesh",
    level: "Beginner OK",
    price: "From ₹990",
    img: "https://images.unsplash.com/photo-1549144511-f099e773c147?w=600&q=80",
  },
  {
    name: "Luxury Camping",
    location: "Spiti Valley",
    level: "Easy",
    price: "From ₹5,500",
    img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80",
  },
];

const BARS = [
  {
    name: "Sky Lounge Mumbai",
    type: "Rooftop Bar",
    img: "https://images.unsplash.com/photo-1536528277702-a4a8c82e92b6?w=600&q=80",
  },
  {
    name: "Tito's Beach Shack",
    type: "Beach Bar — Goa",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
  },
  {
    name: "The Cocktail Bar Delhi",
    type: "Cocktail Lounge",
    img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80",
  },
  {
    name: "Aer Bar Dubai",
    type: "Pool Bar",
    img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80",
  },
  {
    name: "Wine & Dine Bengaluru",
    type: "Wine Bar",
    img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
  },
  {
    name: "Neon Nights Club",
    type: "Nightclub — Hyderabad",
    img: "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&q=80",
  },
  {
    name: "Cabana Bar Maldives",
    type: "Resort Cabana Bar",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
  },
  {
    name: "Jazz & Blues Pune",
    type: "Jazz Bar",
    img: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80",
  },
];

const PACKAGES = [
  {
    name: "Budget Backpacker",
    dest: "South India",
    duration: "7N/8D",
    price: "₹18,500",
    img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80",
    features: [
      "Budget stays",
      "Train travel",
      "Street food tours",
      "Group of 10+",
    ],
  },
  {
    name: "Premium Getaway",
    dest: "Goa + Bali",
    duration: "10N/11D",
    price: "₹95,000",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
    features: [
      "4-star hotels",
      "Return flights",
      "Private cab",
      "Guided tours",
    ],
    featured: true,
  },
  {
    name: "Royal Rajasthan",
    dest: "Jaipur + Udaipur",
    duration: "8N/9D",
    price: "₹1,20,000",
    img: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600&q=80",
    features: [
      "Palace hotels",
      "Heritage tours",
      "Cultural show",
      "Luxury cab",
    ],
  },
  {
    name: "Honeymoon Package",
    dest: "Maldives",
    duration: "6N/7D",
    price: "₹2,10,000",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
    features: [
      "Overwater villa",
      "Couple spa",
      "Candlelit dinner",
      "Sunset cruise",
    ],
    featured: true,
  },
  {
    name: "Group Europe Tour",
    dest: "5 Countries",
    duration: "14N/15D",
    price: "₹2,85,000",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
    features: [
      "15 people group",
      "3-star hotels",
      "Euro rail pass",
      "English guide",
    ],
  },
  {
    name: "Weekend Escape",
    dest: "Manali / Coorg",
    duration: "3N/4D",
    price: "₹12,000",
    img: "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=600&q=80",
    features: [
      "Quick getaway",
      "Comfortable stay",
      "Local sightseeing",
      "All meals",
    ],
  },
];

const GUIDES = [
  {
    name: "Arjun Sharma",
    specialty: "North India & Himalayas",
    langs: "Hindi, English",
    rating: "4.9★ (312 reviews)",
    rate: "₹2,500/day",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Priya Nair",
    specialty: "Kerala & South India",
    langs: "Malayalam, English",
    rating: "4.8★ (198 reviews)",
    rate: "₹2,000/day",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Rahul Mehta",
    specialty: "Rajasthan Heritage",
    langs: "Hindi, French",
    rating: "4.9★ (276 reviews)",
    rate: "₹2,800/day",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
  },
  {
    name: "Deepa Singh",
    specialty: "International Tours",
    langs: "English, Spanish",
    rating: "5.0★ (421 reviews)",
    rate: "₹3,500/day",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
  },
];

const GALLERY_IMGS = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=75",
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&q=75",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&q=75",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=75",
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=500&q=75",
  "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500&q=75",
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&q=75",
  "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=500&q=75",
  "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=500&q=75",
  "https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=500&q=75",
  "https://images.unsplash.com/photo-1530866495561-82ef1f4e025d?w=500&q=75",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=75",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=75",
  "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=500&q=75",
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&q=75",
];

const TESTIMONIALS = [
  {
    quote:
      "Voyage Luxe made our honeymoon in Maldives absolutely magical. Every detail was perfect — from the overwater villa to the sunset cruise. We felt like royalty!",
    name: "Priya & Rohan",
    location: "Mumbai",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    quote:
      "Best travel agency I have ever used! Our Bali trip was flawless. The hotel recommendations, the tour guide, everything was top class. Already booked our next trip!",
    name: "Vikram Kapoor",
    location: "Bengaluru",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    quote:
      "The Himalayan trekking package was beyond my expectations. The adventure team was professional and the views were breathtaking. A life-changing experience!",
    name: "Anjali Desai",
    location: "Pune",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80",
  },
];
