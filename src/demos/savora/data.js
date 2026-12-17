const U = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const BRAND = {
  name: 'SAVORA',
  tagline: 'A Dining Experience Reimagined',
  address: '12 Heritage Lane, Colaba, Mumbai 400 001',
  phone: '+91 22 6789 0123',
  hours: 'Tue–Sun: 12:00 – 15:00, 19:00 – 23:30',
}

export const MENU = [
  {
    id: 1, category: 'Starters',
    items: [
      { id: 101, name: 'Truffle Arancini', desc: 'Arborio rice, black truffle, aged parmesan, saffron aioli', price: 1200, veg: true, chef: true, image: U('1565299624946-b28f40a0ae38') },
      { id: 102, name: 'Seared Scallops', desc: 'Hand-dived scallops, pea purée, crispy pancetta, micro herbs', price: 1850, veg: false, chef: false, image: U('1559742811-822873691df8') },
      { id: 103, name: 'Burrata di Stagione', desc: 'Fresh burrata, heirloom tomatoes, aged balsamic, basil oil', price: 1400, veg: true, chef: false, image: U('1565299507177-b0ac66763828') },
      { id: 104, name: 'Lobster Bisque', desc: 'Atlantic lobster, Cognac cream, caviar, chive oil', price: 2200, veg: false, chef: true, image: U('1540189549336-e6e99700298e') },
    ]
  },
  {
    id: 2, category: 'Mains',
    items: [
      { id: 201, name: 'A5 Wagyu Tenderloin', desc: 'Japanese A5 Wagyu, truffled mash, morel jus, seasonal greens', price: 8500, veg: false, chef: true, image: U('1546069901-ba9599a7e63c') },
      { id: 202, name: 'Bouillabaisse Royale', desc: 'Marseille-style seafood broth, rouille, gruyère croutons', price: 4200, veg: false, chef: false, image: U('1414235077428-338989a2e8c0') },
      { id: 203, name: 'Wild Mushroom Risotto', desc: 'Porcini, chanterelle, arborio, 48-month Parmigiano, truffle', price: 2800, veg: true, chef: false, image: U('1551183053-bf91798f9c79') },
      { id: 204, name: 'Duck Confit', desc: 'Slow-cooked duck leg, cherry gastrique, dauphinoise, haricots verts', price: 3600, veg: false, chef: false, image: U('1476224203421-9ac39bcb3327') },
    ]
  },
  {
    id: 3, category: 'Desserts',
    items: [
      { id: 301, name: 'Grand Cru Soufflé', desc: 'Valrhona 72% soufflé, Tahitian vanilla ice cream, gold leaf', price: 1600, veg: true, chef: true, image: U('1571877227200-a0d98ea607e9') },
      { id: 302, name: 'Mille-Feuille', desc: 'Caramelised puff pastry, crème diplomat, wild strawberries', price: 1200, veg: true, chef: false, image: U('1488477181127-9817eab8dfc2') },
      { id: 303, name: 'Cheese Trolley', desc: 'Selection of 6 artisan cheeses, honeycomb, dried fruits, house-made crackers', price: 2400, veg: true, chef: false, image: U('1452195100486-9cc805987862') },
    ]
  },
  {
    id: 4, category: 'Beverages',
    items: [
      { id: 401, name: 'Reserve Wine Pairing', desc: '5-course curated wine pairing by our sommelier', price: 4500, veg: true, chef: false, image: U('1510812431401-41d2bd2722f3') },
      { id: 402, name: 'Artisan Mocktails', desc: 'Seasonal garden-to-glass creations, non-alcoholic', price: 650, veg: true, chef: false, image: U('1544145945-f90425340c7e') },
      { id: 403, name: 'Single-Origin Coffee', desc: 'Ethiopian Yirgacheffe, Chemex or espresso, served with petit fours', price: 480, veg: true, chef: false, image: U('1495474472287-4d71bcdd2085') },
    ]
  },
]

export const CHEFS = [
  {
    name: 'Chef Arjun Mehta',
    title: 'Executive Chef',
    bio: "Trained at Le Cordon Bleu Paris and Alain Ducasse's Monaco restaurants. Arjun brings 20 years of classical French technique, reinterpreted through the lens of South Asian spice philosophy.",
    accolades: ['Michelin-starred, 2019–2024', 'Forbes 30 Under 30 Chefs', 'James Beard Nominee'],
    image: U('1472099645785-5658abf4ff4e'),
  },
  {
    name: 'Chef Priya Nair',
    title: 'Pastry Chef',
    bio: 'A graduate of the École Lenôtre in Paris, Priya spent five years at Fauchon before returning to India. Her desserts are architectural, emotional and unforgettable.',
    accolades: ["Asia's Best Pastry Chef 2022", 'Dessert of the Year — Condé Nast India'],
    image: U('1494790108377-be9c29b29330'),
  },
]

export const TIMESLOTS = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
