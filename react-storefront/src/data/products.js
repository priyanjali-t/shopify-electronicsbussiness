export const PRODUCTS = [
  { id:'p1001', name:'AeroSound Wireless Headphones', price:129.99, rating:4.6, reviews:184, categories:['audio'], img:'/assets/img/AeroSound Wireless Headphones.jpg', colors:['Black','Silver'], options:['Standard'] },
  { id:'p1002', name:'Photon 4K Action Camera', price:249.00, rating:4.4, reviews:92, categories:['cameras'], img:'/assets/img/Photon 4K Action Camera.jpg', colors:['Black'], options:['Standard'] },
  { id:'p1003', name:'Volt Pro Smartwatch', price:179.00, rating:4.2, reviews:210, categories:['wearables'], img:'/assets/img/Volt Pro Smartwatch.jpg', colors:['Black','Gold'], options:['42mm','46mm'] },
  { id:'p1005', name:'Strata Mechanical Keyboard', price:119.00, rating:4.7, reviews:312, categories:['accessories'], img:'/assets/img/Strata Mechanical Keyboard.jpg', colors:['Black','White'], options:['Tactile','Linear'] },
  { id:'p1007', name:'ZenBook Ultra 14', price:1299.00, rating:4.5, reviews:41, categories:['computers'], img:'/assets/img/ZenBook Ultra 14.jpg', colors:['Gray','Blue'], options:['16GB/512GB','32GB/1TB'] },
  { id:'p1008', name:'Pulse Bluetooth Speaker', price:89.00, rating:4.0, reviews:120, categories:['audio'], img:'/assets/img/Pulse Bluetooth Speaker.png', colors:['Black','Red'], options:['Standard'] },
  { id:'p1010', name:'Arc Gaming Mouse', price:49.00, rating:4.3, reviews:88, categories:['accessories'], img:'/assets/img/Arc Gaming Mouse.jpg', colors:['Black','White'], options:['Standard'] },
  { id:'p1011', name:'Halo 27” 4K Monitor', price:399.00, rating:4.4, reviews:77, categories:['monitors'], img:'/assets/img/Halo 27” 4K Monitor.jpg', colors:['Black'], options:['Standard'] }
]
export function findProductById(id){ return PRODUCTS.find(p=>p.id===id) }
