export interface Category {
  id: string
  name: string
  description: string
  icon: string
  image?: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  inStock: boolean
  expirationDate?: string
  promotion?: string
}

export interface OrderItem {
  productId: number
  productName: string
  quantity: number
  price: number
  date: string
}

export interface Order {
  id: string
  items: OrderItem[]
  totalAmount: number
  paidAmount: number
  pendingAmount: number
  paymentDates: { date: string; amount: number }[]
  status: "completed" | "partial" | "pending"
  orderDate: string
}

export interface DistributionRoute {
  id: string
  sector: string
  day: string
  date: string
  time: string
  address: string
}

export interface Promotion {
  id: string
  name: string
  description: string
  discount: number
  expirationDate: string
  applicableProducts: number[]
  active: boolean
}

export interface DeliverySchedule {
  id: string
  sector: string
  date: string
  time: string
  latitude: number
  longitude: number
  notified: boolean
}

export interface Admin {
  id: string
  email: string
  name: string
  password?: string
  createdAt: string
}

export interface Seller {
  id: string
  name: string
  email: string
  phone: string
  assignedSectors: string[]
  joinDate: string
  isActive: boolean
}

export interface ClientPayment {
  id: string
  clientId: string
  clientName: string
  sector: string
  address: string
  latitude: number
  longitude: number
  totalDebt: number
  paidAmount: number
  pendingAmount: number
  lastPaymentDate: string
  paymentHistory: { date: string; amount: number; method: "nequi" | "davivienda" | "cash"; seller?: string }[]
}

export const categories: Category[] = [
  {
    id: "all",
    name: "Todos",
    description: "Ver todos los productos",
    icon: "📦",
    image: "/placeholder.svg",
  },
  {
    id: "milk",
    name: "Leche",
    description: "Leches premium",
    icon: "🥛",
    image: "/glass-of-fresh-milk.png",
  },
  {
    id: "cheese",
    name: "Queso",
    description: "Quesos artesanales",
    icon: "🧀",
    image: "/aged-cheddar-cheese-block.jpg",
  },
  {
    id: "yogurt",
    name: "Yogur",
    description: "Yogures naturales",
    icon: "🥣",
    image: "/bowl-of-greek-yogurt.jpg",
  },
  {
    id: "butter",
    name: "Mantequilla",
    description: "Mantequilla fresca",
    icon: "🧈",
    image: "/fresh-creamy-butter-block.jpg",
  },
]

export const products: Product[] = [
  {
    id: 1,
    name: "Leche Integral Orgánica",
    description: "Leche cremosa y completa de vacas alimentadas con pasto",
    price: 4.99,
    image: "/glass-of-fresh-milk.png",
    category: "milk",
    stock: 25,
    inStock: true,
    expirationDate: "2024-11-08",
    promotion: "PROMO001",
  },
  {
    id: 2,
    name: "Queso Cheddar Artesanal",
    description: "Queso envejecido 12 meses con sabor rico y complejo",
    price: 12.99,
    image: "/aged-cheddar-cheese-block.jpg",
    category: "cheese",
    stock: 10,
    inStock: true,
  },
  {
    id: 3,
    name: "Yogur Griego",
    description: "Yogur espeso, cremoso y repleto de proteína",
    price: 6.49,
    image: "/bowl-of-greek-yogurt.jpg",
    category: "yogurt",
    stock: 20,
    inStock: true,
    expirationDate: "2024-11-05",
    promotion: "PROMO002",
  },
  {
    id: 4,
    name: "Mantequilla Premium",
    description: "Mantequilla pura y dorada con sabor excepcional",
    price: 8.99,
    image: "/fresh-creamy-butter-block.jpg",
    category: "butter",
    stock: 15,
    inStock: true,
  },
  {
    id: 5,
    name: "Leche Desnatada",
    description: "Leche baja en grasa, ligera y nutritiva",
    price: 3.99,
    image: "/glass-of-fresh-milk.png",
    category: "milk",
    stock: 30,
    inStock: true,
    expirationDate: "2024-11-09",
    promotion: "PROMO001",
  },
  {
    id: 6,
    name: "Queso de Cabra",
    description: "Queso suave y cremoso con toque agridulce",
    price: 14.99,
    image: "/aged-cheddar-cheese-block.jpg",
    category: "cheese",
    stock: 8,
    inStock: true,
  },
  {
    id: 7,
    name: "Yogur Natural",
    description: "Yogur natural sin azúcares añadidos",
    price: 5.99,
    image: "/bowl-of-greek-yogurt.jpg",
    category: "yogurt",
    stock: 18,
    inStock: true,
    expirationDate: "2024-11-06",
    promotion: "PROMO002",
  },
  {
    id: 8,
    name: "Mantequilla con Sal",
    description: "Mantequilla salada para acompañamientos",
    price: 7.99,
    image: "/fresh-creamy-butter-block.jpg",
    category: "butter",
    stock: 12,
    inStock: true,
  },
]

export const sampleOrders: Order[] = [
  {
    id: "ORD001",
    items: [
      { productId: 1, productName: "Leche Integral Orgánica", quantity: 2, price: 4.99, date: "2024-11-01" },
      { productId: 3, productName: "Yogur Griego", quantity: 1, price: 6.49, date: "2024-11-01" },
    ],
    totalAmount: 16.47,
    paidAmount: 8.23,
    pendingAmount: 8.24,
    paymentDates: [
      { date: "2024-11-01", amount: 8.23 },
      { date: "2024-11-08", amount: 8.24 },
    ],
    status: "partial",
    orderDate: "2024-11-01",
  },
  {
    id: "ORD002",
    items: [
      { productId: 2, productName: "Queso Cheddar Artesanal", quantity: 1, price: 12.99, date: "2024-10-25" },
      { productId: 4, productName: "Mantequilla Premium", quantity: 2, price: 8.99, date: "2024-10-25" },
    ],
    totalAmount: 30.97,
    paidAmount: 30.97,
    pendingAmount: 0,
    paymentDates: [{ date: "2024-10-25", amount: 30.97 }],
    status: "completed",
    orderDate: "2024-10-25",
  },
]

export const distributionRoutes: DistributionRoute[] = [
  {
    id: "ROUTE001",
    sector: "Centro",
    day: "Lunes",
    date: "2024-11-04",
    time: "08:00 - 10:00",
    address: "Centro Comercial, Calle Principal",
  },
  {
    id: "ROUTE002",
    sector: "Sur",
    day: "Martes",
    date: "2024-11-05",
    time: "10:00 - 12:00",
    address: "Barrio Sur, Avenida Secundaria",
  },
  {
    id: "ROUTE003",
    sector: "Norte",
    day: "Miércoles",
    date: "2024-11-06",
    time: "08:00 - 10:00",
    address: "Zona Norte, Carrera Principal",
  },
  {
    id: "ROUTE004",
    sector: "Este",
    day: "Jueves",
    date: "2024-11-07",
    time: "10:00 - 12:00",
    address: "Sector Este, Boulevard Norte",
  },
  {
    id: "ROUTE005",
    sector: "Oeste",
    day: "Viernes",
    date: "2024-11-08",
    time: "08:00 - 10:00",
    address: "Zona Oeste, Avenida Poniente",
  },
]

export const promotions: Promotion[] = [
  {
    id: "PROMO001",
    name: "Descuento Leche",
    description: "20% descuento en todas las leches",
    discount: 20,
    expirationDate: "2024-11-15",
    applicableProducts: [1, 5],
    active: true,
  },
  {
    id: "PROMO002",
    name: "Oferta Yogur",
    description: "Buy 2 Get 1 Free en Yogures",
    discount: 33,
    expirationDate: "2024-11-10",
    applicableProducts: [3, 7],
    active: true,
  },
]

export const deliverySchedules: DeliverySchedule[] = [
  {
    id: "DEL001",
    sector: "Centro",
    date: "2024-11-04",
    time: "08:00 - 10:00",
    latitude: 4.711,
    longitude: -74.0721,
    notified: false,
  },
  {
    id: "DEL002",
    sector: "Sur",
    date: "2024-11-05",
    time: "10:00 - 12:00",
    latitude: 4.6297,
    longitude: -74.0891,
    notified: false,
  },
  {
    id: "DEL003",
    sector: "Norte",
    date: "2024-11-06",
    time: "08:00 - 10:00",
    latitude: 4.8297,
    longitude: -74.0891,
    notified: false,
  },
  {
    id: "DEL004",
    sector: "Este",
    date: "2024-11-07",
    time: "10:00 - 12:00",
    latitude: 4.711,
    longitude: -74.0221,
    notified: false,
  },
  {
    id: "DEL005",
    sector: "Oeste",
    date: "2024-11-08",
    time: "08:00 - 10:00",
    latitude: 4.711,
    longitude: -74.1221,
    notified: false,
  },
]

// Sample data for admins
export const adminUsers: Admin[] = [
  {
    id: "admin1",
    email: "admin@dairyapp.com",
    name: "Administrador Principal",
    createdAt: "2024-01-01",
  },
]

// Sample data for sellers
export const sellers: Seller[] = [
  {
    id: "seller1",
    name: "Juan Pérez",
    email: "juan@dairyapp.com",
    phone: "+573001234567",
    assignedSectors: ["Centro", "Sur"],
    joinDate: "2024-01-15",
    isActive: true,
  },
  {
    id: "seller2",
    name: "María García",
    email: "maria@dairyapp.com",
    phone: "+573009876543",
    assignedSectors: ["Norte", "Este"],
    joinDate: "2024-02-01",
    isActive: true,
  },
]

// Sample data for client payments
export const clientPayments: ClientPayment[] = [
  {
    id: "pay1",
    clientId: "client1",
    clientName: "Carlos López",
    sector: "Centro",
    address: "Calle 10 #20-30, Centro Comercial",
    latitude: 4.711,
    longitude: -74.0721,
    totalDebt: 50.0,
    paidAmount: 30.0,
    pendingAmount: 20.0,
    lastPaymentDate: "2024-10-25",
    paymentHistory: [
      { date: "2024-10-20", amount: 15.0, method: "cash", seller: "seller1" },
      { date: "2024-10-25", amount: 15.0, method: "nequi" },
    ],
  },
  {
    id: "pay2",
    clientId: "client2",
    clientName: "Ana Martínez",
    sector: "Sur",
    address: "Avenida Principal #45-15, Barrio Sur",
    latitude: 4.6297,
    longitude: -74.0891,
    totalDebt: 75.5,
    paidAmount: 75.5,
    pendingAmount: 0,
    lastPaymentDate: "2024-10-28",
    paymentHistory: [{ date: "2024-10-28", amount: 75.5, method: "davivienda" }],
  },
  {
    id: "pay3",
    clientId: "client3",
    clientName: "Roberto Silva",
    sector: "Norte",
    address: "Carrera 5 #80-50, Zona Norte",
    latitude: 4.8297,
    longitude: -74.0891,
    totalDebt: 120.0,
    paidAmount: 50.0,
    pendingAmount: 70.0,
    lastPaymentDate: "2024-10-15",
    paymentHistory: [
      { date: "2024-10-10", amount: 25.0, method: "cash", seller: "seller2" },
      { date: "2024-10-15", amount: 25.0, method: "nequi" },
    ],
  },
  {
    id: "pay4",
    clientId: "client4",
    clientName: "Patricia Rodríguez",
    sector: "Este",
    address: "Boulevard Este #12-90, Sector Este",
    latitude: 4.711,
    longitude: -74.0221,
    totalDebt: 90.0,
    paidAmount: 45.0,
    pendingAmount: 45.0,
    lastPaymentDate: "2024-10-20",
    paymentHistory: [{ date: "2024-10-20", amount: 45.0, method: "cash", seller: "seller1" }],
  },
  {
    id: "pay5",
    clientId: "client5",
    clientName: "Diego Acosta",
    sector: "Oeste",
    address: "Avenida Poniente #67-23, Zona Oeste",
    latitude: 4.711,
    longitude: -74.1221,
    totalDebt: 55.0,
    paidAmount: 55.0,
    pendingAmount: 0,
    lastPaymentDate: "2024-10-22",
    paymentHistory: [{ date: "2024-10-22", amount: 55.0, method: "nequi" }],
  },
]
