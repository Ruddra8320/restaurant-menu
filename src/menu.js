export const categories = [
  { id: 'starters', name: 'Starters' },
  { id: 'mains', name: 'Mains' },
  { id: 'light', name: 'Light meals' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'drinks', name: 'Drinks' },
]

export const dishes = [
  { id: 'samosa', category: 'starters', name: 'Punjabi samosa', description: 'Three crisp pastries filled with spiced potato and peas.', price: 120, size: '180 g', veg: true, photo: 'samosa.jpg' },
  { id: 'paneer-tikka', category: 'starters', name: 'Paneer tikka', description: 'Chargrilled paneer in a turmeric and yoghurt marinade.', price: 260, size: '220 g', veg: true, photo: 'paneer-tikka.jpg' },
  { id: 'samosa-chaat', category: 'starters', name: 'Samosa chaat', description: 'Crushed samosa with chickpeas, onion, coriander and chutney.', price: 160, size: '250 g', veg: true, photo: 'samosa-chaat.jpg' },

  { id: 'paneer-butter-masala', category: 'mains', name: 'Paneer butter masala', description: 'Soft paneer in a creamy tomato sauce.', price: 340, size: '300 g', veg: true, photo: 'paneer-butter-masala.jpg' },
  { id: 'biryani', category: 'mains', name: 'Vegetable biryani', description: 'Long-grain rice layered with vegetables and whole spices.', price: 290, size: '400 g', veg: true, photo: 'biryani.jpg' },
  { id: 'veg-thali', category: 'mains', name: 'Vegetable thali', description: 'Two curries, pickle and fresh chapati on one plate.', price: 310, size: '550 g', veg: true, photo: 'veg-thali.jpg' },

  { id: 'idli', category: 'light', name: 'Idli with coconut chutney', description: 'Three steamed rice cakes with fresh coconut chutney.', price: 110, size: '200 g', veg: true, photo: 'idli.jpg' },
  { id: 'garden-bowl', category: 'light', name: 'Avocado garden bowl', description: 'Avocado, chickpeas, sweet potato, tomato and greens.', price: 280, size: '350 g', veg: true, photo: 'garden-bowl.jpg' },

  { id: 'brownie', category: 'desserts', name: 'Dark chocolate brownie', description: 'Dense, fudgy brownie with warm chocolate sauce.', price: 180, size: '120 g', veg: true, photo: 'brownie.jpg' },
  { id: 'tiramisu', category: 'desserts', name: 'Tiramisu', description: 'Coffee-soaked sponge, mascarpone and cocoa.', price: 240, size: '150 g', veg: true, photo: 'tiramisu.jpg' },
  { id: 'sundae', category: 'desserts', name: 'Cookie sundae', description: 'Chocolate and vanilla ice cream layered with cookie crumbs.', price: 220, size: '200 g', veg: true, photo: 'sundae.jpg' },
  { id: 'donuts', category: 'desserts', name: 'Glazed doughnuts', description: 'Three doughnuts with chocolate glaze and sprinkles.', price: 190, size: '180 g', veg: true, photo: 'donuts.jpg' },

  { id: 'iced-tea', category: 'drinks', name: 'Lime iced tea', description: 'Black tea over ice with fresh lime.', price: 110, size: '300 ml', veg: true, photo: 'iced-tea.jpg' },
  { id: 'cookie-shake', category: 'drinks', name: 'Chocolate cookie shake', description: 'Thick chocolate milkshake topped with cream and a cookie.', price: 190, size: '350 ml', veg: true, photo: 'cookie-shake.jpg' },
]
