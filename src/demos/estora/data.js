const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const BRAND = {
  name: 'ESTORA',
  tagline: 'Find Your Perfect Space',
  phone: '+91 80 4567 8901',
  email: 'hello@estora.demo',
}

export const PROPERTIES = [
  {
    id: 1, name: 'The Meridian Penthouse', type: 'Penthouse', status: 'For Sale',
    price: 24500000, area: 4200, beds: 4, baths: 5, parking: 3,
    location: 'Koramangala, Bangalore', city: 'Bangalore',
    tags: ['Sea View', 'Private Pool', 'Smart Home'],
    description: 'A sky-high residence commanding 270° views of Bangalore. Featuring a private rooftop pool, 12-ft ceilings and curated art installations.',
    features: ['Private rooftop pool', '12ft floor-to-ceiling windows', 'Fully automated smart home', 'Dedicated concierge', 'Wine cellar'],
    furnished: 'Fully Furnished',
    image: U('1512917774080-9991f1c4c750'),
  },
  {
    id: 2, name: 'Helix Towers – 4 BHK', type: 'Apartment', status: 'For Sale',
    price: 8900000, area: 2400, beds: 4, baths: 4, parking: 2,
    location: 'Bandra West, Mumbai', city: 'Mumbai',
    tags: ['Sea View', 'Gym & Pool', 'Concierge'],
    description: 'An iconic tower residence with sea views from every room. Designed by Pritzker-winning architects with sustainability at its core.',
    features: ['Sea-facing balcony', 'Private gym & pool access', '24-hr concierge', 'Modular kitchen', 'Italian marble floors'],
    furnished: 'Semi Furnished',
    image: U('1484154218962-a197022b5858'),
  },
  {
    id: 3, name: 'Cypress Grove Villa', type: 'Villa', status: 'For Sale',
    price: 45000000, area: 7500, beds: 6, baths: 7, parking: 4,
    location: 'Jubilee Hills, Hyderabad', city: 'Hyderabad',
    tags: ['Private Garden', 'Pool', 'Theatre Room'],
    description: 'A grand gated villa on 1.2 acres of landscaped grounds. Classic European architecture with every modern comfort imaginable.',
    features: ['1.2-acre landscaped garden', 'Private pool & cabana', 'Home theatre', 'Guest cottage', 'Staff quarters'],
    furnished: 'Fully Furnished',
    image: U('1583608205776-bfd35f0d9f83'),
  },
  {
    id: 4, name: 'Prism Loft Studio', type: 'Studio', status: 'For Rent',
    price: 85000, area: 850, beds: 1, baths: 1, parking: 1,
    location: 'Indiranagar, Bangalore', city: 'Bangalore',
    tags: ['Modern', 'Pet Friendly', 'Work-from-home'],
    description: 'A light-flooded contemporary studio in the heart of Indiranagar. Industrial exposed concrete meets warm timber — perfect for creatives.',
    features: ['Exposed concrete + timber', 'Work-from-home nook', 'High-speed fibre internet', 'Pet friendly', 'Rooftop garden access'],
    furnished: 'Fully Furnished',
    image: U('1502672260266-1c1ef2d93688'),
  },
  {
    id: 5, name: 'Citrine Heights – 3 BHK', type: 'Apartment', status: 'For Sale',
    price: 5600000, area: 1650, beds: 3, baths: 3, parking: 2,
    location: 'Golf Course Road, Gurugram', city: 'Gurugram',
    tags: ['Golf View', 'Clubhouse', 'Kids Zone'],
    description: 'Golf-course-facing residences in a master-planned township with world-class amenities. Ready to move in.',
    features: ['Golf course view', 'Olympic pool', 'International school nearby', 'Shopping promenade', 'EV charging points'],
    furnished: 'Unfurnished',
    image: U('1613977257363-707ba9348227'),
  },
  {
    id: 6, name: 'The Foundry Loft', type: 'Apartment', status: 'For Rent',
    price: 120000, area: 1800, beds: 2, baths: 2, parking: 1,
    location: 'Lower Parel, Mumbai', city: 'Mumbai',
    tags: ['Heritage', 'Industrial Chic', 'City View'],
    description: 'A converted mill heritage building with original brickwork, 20-ft ceilings and double-height windows. An address unlike any other.',
    features: ['Heritage mill conversion', '20ft ceilings', 'Original exposed brick', 'City skyline views', 'Private entrance'],
    furnished: 'Fully Furnished',
    image: U('1486325212027-8081e485255e'),
  },
]

export const PROPERTY_TYPES = ['All', 'Apartment', 'Villa', 'Penthouse', 'Studio']
export const STATUS_TYPES = ['All', 'For Sale', 'For Rent']
export const CITIES = ['All Cities', 'Bangalore', 'Mumbai', 'Hyderabad', 'Gurugram']
