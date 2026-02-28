/* Electronics catalog (sample data) */
const PRODUCTS = [
  {
    id: 'p1001',
    name: 'AeroSound Wireless Headphones',
    description: 'Active noise-cancelling Bluetooth headphones with 40h battery and spatial audio.',
    price: 129.99,
    rating: 4.6,
    reviews: 184,
    categories: ['audio','headphones'],
    tags: ['wireless','bluetooth','noise-cancelling'],
    images: [
      'assets/img/AeroSound Wireless Headphones.jpg'
    ],
    colors: ['Black','Silver','Blue'],
    options: ['Standard'],
    featured: true
  },
  {
    id: 'p1002',
    name: 'Photon 4K Action Camera',
    description: 'Rugged 4K60 action cam with wide dynamic range and waterproof housing.',
    price: 249.00,
    rating: 4.4,
    reviews: 92,
    categories: ['cameras','video'],
    tags: ['4k','action','outdoor'],
    images: [
      'assets/img/Photon 4K Action Camera.jpg'
    ],
    colors: ['Black'],
    options: ['Standard','Creator Kit'],
    featured: true
  },
  {
    id: 'p1003',
    name: 'Volt Pro Smartwatch',
    description: 'AMOLED display, GPS, heart rate, and 10-day battery life.',
    price: 179.00,
    rating: 4.2,
    reviews: 210,
    categories: ['wearables'],
    tags: ['smartwatch','fitness'],
    images: [
      'assets/img/Volt Pro Smartwatch.jpg'
    ],
    colors: ['Black','Gold','Green'],
    options: ['42mm','46mm'],
    featured: true
  },
  {
    id: 'p1004',
    name: 'Nebula Portable Projector',
    description: '1080p portable projector with auto keystone and built-in speakers.',
    price: 299.00,
    rating: 4.3,
    reviews: 58,
    categories: ['home theater','projectors'],
    tags: ['projector','portable'],
    images: [
      'assets/img/Nebula Portable Projector.jpg'
    ],
    colors: ['Black','White'],
    options: ['Standard']
  },
  {
    id: 'p1005',
    name: 'Strata Mechanical Keyboard',
    description: 'Hot-swappable 75% keyboard with RGB and PBT keycaps.',
    price: 119.00,
    rating: 4.7,
    reviews: 312,
    categories: ['accessories','keyboards'],
    tags: ['mechanical','rgb','hot-swap'],
    images: [
      'assets/img/Strata Mechanical Keyboard.jpg'
    ],
    colors: ['Black','White'],
    options: ['Tactile','Linear']
  },
  {
    id: 'p1006',
    name: 'Flux USB-C Hub',
    description: '7-in-1 USB-C hub with 100W pass-through and 4K HDMI.',
    price: 59.00,
    rating: 4.1,
    reviews: 78,
    categories: ['accessories','hubs'],
    tags: ['usb-c','hub'],
    images: [
      'assets/img/Flux USB-C Hub.jpg'
    ],
    colors: ['Space Gray','Silver'],
    options: ['Standard']
  },
  {
    id: 'p1007',
    name: 'ZenBook Ultra 14',
    description: 'Ultra-light 14” laptop with latest-gen CPU and OLED display.',
    price: 1299.00,
    rating: 4.5,
    reviews: 41,
    categories: ['computers','laptops'],
    tags: ['laptop','oled'],
    images: [
      'assets/img/ZenBook Ultra 14.jpg'
    ],
    colors: ['Gray','Blue'],
    options: ['16GB/512GB','32GB/1TB']
  },
  {
    id: 'p1008',
    name: 'Pulse Bluetooth Speaker',
    description: 'Compact speaker with deep bass and 24h battery.',
    price: 89.00,
    rating: 4.0,
    reviews: 120,
    categories: ['audio','speakers'],
    tags: ['bluetooth','portable'],
    images: [
      'assets/img/Pulse Bluetooth Speaker.png'
    ],
    colors: ['Black','Red','Blue'],
    options: ['Standard']
  },
  {
    id: 'p1009',
    name: 'Orbit Drone Mini',
    description: 'Mini drone with 2K camera and obstacle avoidance.',
    price: 199.00,
    rating: 4.2,
    reviews: 65,
    categories: ['drones'],
    tags: ['drone','camera'],
    images: [
      'assets/img/Orbit Drone Mini.webp'
    ],
    colors: ['Black'],
    options: ['Standard']
  },
  {
    id: 'p1010',
    name: 'Arc Gaming Mouse',
    description: 'Ergonomic gaming mouse with 26K DPI sensor and RGB.',
    price: 49.00,
    rating: 4.3,
    reviews: 88,
    categories: ['accessories','mice'],
    tags: ['gaming','rgb'],
    images: [
      'assets/img/Arc Gaming Mouse.jpg'
    ],
    colors: ['Black','White'],
    options: ['Standard']
  },
  {
    id: 'p1011',
    name: 'Halo 27” 4K Monitor',
    description: '4K IPS monitor with 95% DCI-P3 and 144Hz.',
    price: 399.00,
    rating: 4.4,
    reviews: 77,
    categories: ['monitors'],
    tags: ['monitor','4k','144hz'],
    images: [
      'assets/img/Halo 27” 4K Monitor.jpg'
    ],
    colors: ['Black'],
    options: ['Standard']
  },
  {
    id: 'p1012',
    name: 'Nimbus Smart Light Strip',
    description: 'Addressable RGBIC light strip with app control.',
    price: 29.00,
    rating: 4.1,
    reviews: 203,
    categories: ['smart home','lighting'],
    tags: ['smart','lighting'],
    images: [
      'assets/img/Nimbus Smart Light Strip.jpg'
    ],
    colors: ['RGB'],
    options: ['2m','5m']
  }
];

function findProductById(id){ return PRODUCTS.find(p=>p.id===id) }

window.Catalog = { PRODUCTS, findProductById };
