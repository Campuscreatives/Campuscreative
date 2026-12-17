export const BRAND = {
  name: 'WAYORA',
  tagline: 'The World Is Waiting',
  phone: '+91 1800 909 7070',
  email: 'explore@wayora.demo',
}

export const DESTINATIONS = [
  {
    id: 1, name: 'Santorini', country: 'Greece', region: 'Europe',
    price: 185000, duration: '7 Nights', category: 'Romantic',
    rating: 4.9, reviews: 1240,
    highlight: 'Caldera sunsets & cave hotels',
    description: 'Iconic blue-domed churches against volcanic cliffs. Private wine tastings, yacht charters and the most breathtaking sunsets on earth.',
    tags: ['Couple\'s Paradise', 'Luxury Hotels', 'Island Hopping'],
    emoji: '🏛️',
  },
  {
    id: 2, name: 'Kyoto', country: 'Japan', region: 'Asia',
    price: 165000, duration: '8 Nights', category: 'Cultural',
    rating: 4.9, reviews: 1850,
    highlight: 'Ancient temples & cherry blossoms',
    description: "A city of 1,600 Buddhist temples, traditional tea ceremonies, geisha districts and the world's most serene bamboo groves.",
    tags: ['UNESCO Sites', 'Tea Ceremony', 'Ryokan Stay'],
    emoji: '⛩️',
  },
  {
    id: 3, name: 'Maldives', country: 'Maldives', region: 'Indian Ocean',
    price: 220000, duration: '5 Nights', category: 'Beach & Luxury',
    rating: 5.0, reviews: 920,
    highlight: 'Overwater bungalows & coral reefs',
    description: 'Your private overwater villa with a glass floor and direct ocean access. Dive, snorkel and watch the sun set over an endless horizon.',
    tags: ['Overwater Villas', 'Diving', 'Honeymoon Special'],
    emoji: '🏝️',
  },
  {
    id: 4, name: 'Patagonia', country: 'Argentina/Chile', region: 'South America',
    price: 280000, duration: '10 Nights', category: 'Adventure',
    rating: 4.8, reviews: 560,
    highlight: 'Glaciers, peaks & wilderness lodges',
    description: 'Hike to the base of the iconic Torres del Paine. Trek beside glaciers, spot condors and sleep in private eco-lodges with wild views.',
    tags: ['Trekking', 'Glaciers', 'Wildlife'],
    emoji: '🏔️',
  },
  {
    id: 5, name: 'Marrakech', country: 'Morocco', region: 'Africa',
    price: 95000, duration: '6 Nights', category: 'Cultural',
    rating: 4.7, reviews: 1420,
    highlight: 'Medina souks & riad palaces',
    description: 'Step into a living masterpiece of Moorish architecture. Wander souks, dine on rooftop terraces and sleep in centuries-old palace riads.',
    tags: ['Medina', 'Souks', 'Riad Hotels'],
    emoji: '🕌',
  },
  {
    id: 6, name: 'Bali', country: 'Indonesia', region: 'Asia',
    price: 75000, duration: '7 Nights', category: 'Wellness',
    rating: 4.8, reviews: 2100,
    highlight: 'Temples, rice terraces & wellness',
    description: 'Sunrise yoga above the clouds in Ubud, sacred temple ceremonies and private infinity villas overlooking terraced rice paddies.',
    tags: ['Wellness', 'Temples', 'Yoga Retreat'],
    emoji: '🌺',
  },
]

export const REGIONS = ['All', 'Europe', 'Asia', 'Indian Ocean', 'Africa', 'South America']
export const CATEGORIES = ['All', 'Romantic', 'Cultural', 'Beach & Luxury', 'Adventure', 'Wellness']

export const HOTELS = [
  { id: 1, name: 'The Caldera Palace', location: 'Santorini', stars: 5, price: 42000, perNight: true, amenities: ['Private Pool', 'Concierge', 'Spa', 'Helipad'], emoji: '🌊' },
  { id: 2, name: 'Ryokan Ennomori', location: 'Kyoto', stars: 5, price: 18000, perNight: true, amenities: ['Onsen', 'Tea Ceremony', 'Kaiseki Dining', 'Garden Suite'], emoji: '🎋' },
  { id: 3, name: 'Noku Maldives', location: 'Maldives', stars: 5, price: 65000, perNight: true, amenities: ['Overwater Villa', 'Glass Floor', 'Dive Centre', 'Butler'], emoji: '🐠' },
  { id: 4, name: 'Tierra Patagonia', location: 'Torres del Paine', stars: 5, price: 55000, perNight: true, amenities: ['Glacier Views', 'Guided Treks', 'Spa', 'All-inclusive'], emoji: '🦅' },
]
