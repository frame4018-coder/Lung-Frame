
import type { Restaurant, MenuItem, Review, Order, OrderStatus, CartItem } from './types';

// Mock Data Store
const reviewsData: Omit<Review, 'id'>[] = [
    { author: 'Alice', rating: 5, comment: 'อร่อยมาก! ผัดไทยอร่อยที่สุดเท่าที่เคยกินมาเลย แนะนำสุดๆ' },
    { author: 'Bob', rating: 4, comment: 'อาหารอร่อยและส่งเร็วมาก แกงเขียวหวานเผ็ดไปหน่อยสำหรับฉัน แต่ก็ยังอร่อยอยู่' },
    { author: 'Charlie', rating: 5, comment: 'รสชาติเข้มข้นและวัตถุดิบสดใหม่ จะสั่งอีกแน่นอน' },
    { author: 'David', rating: 3, comment: 'อาหารก็โอเค แต่การจัดส่งใช้เวลานานกว่าที่คาดไว้' },
    { author: 'Eve', rating: 4, comment: 'พิซซ่าร้อนและสดใหม่ แป้งพิซซ่าสมบูรณ์แบบ' },
    { author: 'Frank', rating: 5, comment: 'คาโบนาร่าสุดยอด! รสชาติเหมือนทานที่อิตาลีเลย' },
    { author: 'Grace', rating: 2, comment: 'อาหารที่สั่งมาเย็นชืด ผิดหวังมาก' },
    { author: 'Heidi', rating: 5, comment: 'ซูชิคุณภาพดีมาก สดและจัดจานสวยงาม' },
    { author: 'Ivan', rating: 4, comment: 'ราเมนรสชาติเข้มข้นกลมกล่อม เส้นสุกกำลังดี' },
    { author: 'Judy', rating: 3, comment: 'ซูชิโรลเล็กกว่าที่คาดไว้เมื่อเทียบกับราคา' },
    { author: 'Mallory', rating: 5, comment: 'สลัดควินัวเป็นอาหารกลางวันจานโปรดใหม่ของฉัน! สดชื่นและดีต่อสุขภาพมาก' },
    { author: 'Oscar', rating: 4, comment: 'เป็นตัวเลือกที่ดีต่อสุขภาพ แรปอัดแน่นไปด้วยวัตถุดิบสดใหม่' },
];

const fullReviews: Review[] = reviewsData.map((review, index) => ({
    id: `review-${index + 1}`,
    ...review
}));

const restaurantToReviewMap: Record<string, Review[]> = {
    'rest-1': [fullReviews[0], fullReviews[1], fullReviews[2], fullReviews[3]],
    'rest-2': [fullReviews[4], fullReviews[5], fullReviews[6]],
    'rest-3': [fullReviews[7], fullReviews[8], fullReviews[9]],
    'rest-4': [fullReviews[10], fullReviews[11]],
    'rest-5': [],
};


let mockMenus: Record<string, MenuItem[]> = {
    'rest-1': [
        { id: 'menu-1', name: 'ผัดไทย', description: 'เส้นจันท์ผัดกับกุ้งสดและเต้าหู้', price: 120, imageUrl: 'menu-item-1', imageHint: 'pad thai' },
        { id: 'menu-2', name: 'แกงเขียวหวานไก่', description: 'แกงเขียวหวานรสชาติกลมกล่อม', price: 150, imageUrl: 'menu-item-2', imageHint: 'green curry' },
    ],
    'rest-2': [
        { id: 'menu-3', name: 'พิซซ่ามาเกริต้า', description: 'พิซซ่าหน้ามะเขือเทศและชีส', price: 280, imageUrl: 'menu-item-3', imageHint: 'margherita pizza' },
        { id: 'menu-4', name: 'คาโบนาร่า', description: 'สปาเก็ตตี้คาโบนาร่าสูตรต้นตำรับ', price: 250, imageUrl: 'menu-item-4', imageHint: 'spaghetti carbonara' },
    ],
    'rest-3': [
        { id: 'menu-5', name: 'ชุดซูชิรวม', description: 'ซูชิหลากหลายชนิด 10 คำ', price: 450, imageUrl: 'menu-item-5', imageHint: 'sushi platter' },
        { id: 'menu-6', name: 'ทงคตสึราเมน', description: 'ราเมนซุปกระดูกหมูเข้มข้น', price: 180, imageUrl: 'menu-item-6', imageHint: 'tonkotsu ramen' },
    ],
    'rest-4': [
        { id: 'menu-7', name: 'สลัดควินัว', description: 'สลัดเพื่อสุขภาพกับควินัวและอะโวคาโด', price: 160, imageUrl: 'menu-item-7', imageHint: 'quinoa salad' },
        { id: 'menu-8', name: 'แรปไก่ย่าง', description: 'แรปไก่ย่างกับผักสด', price: 135, imageUrl: 'menu-item-8', imageHint: 'chicken wrap' },
    ],
    'rest-5': [
        { id: 'menu-9', name: 'กาแฟอเมริกาโน่', description: 'กาแฟดำเข้มข้น', price: 60, imageUrl: 'menu-item-9', imageHint: 'americano coffee' },
        { id: 'menu-10', name: 'ครัวซองต์', description: 'ครัวซองต์เนยสดอบใหม่', price: 55, imageUrl: 'menu-item-10', imageHint: 'croissant' },
    ],
};


let mockRestaurants: Restaurant[] = [
  {
    id: 'rest-1',
    name: 'บ้านไทย',
    cuisine: 'อาหารไทย',
    rating: 4.5,
    reviewsCount: 120,
    deliveryTime: 30,
    deliveryFee: 40,
    imageUrl: 'restaurant-1',
    imageHint: 'thai restaurant',
    menu: mockMenus['rest-1'],
    reviews: restaurantToReviewMap['rest-1'],
  },
  {
    id: 'rest-2',
    name: 'ไพโอเนียร์ พิซซ่า',
    cuisine: 'อาหารอิตาเลียน',
    rating: 4.8,
    reviewsCount: 250,
    deliveryTime: 25,
    deliveryFee: 30,
    imageUrl: 'restaurant-2',
    imageHint: 'italian pizza',
    menu: mockMenus['rest-2'],
    reviews: restaurantToReviewMap['rest-2'],
  },
  {
    id: 'rest-3',
    name: 'โตเกียวซูชิ',
    cuisine: 'อาหารญี่ปุ่น',
    rating: 4.7,
    reviewsCount: 180,
    deliveryTime: 40,
    deliveryFee: 50,
    imageUrl: 'restaurant-3',
    imageHint: 'sushi bar',
    menu: mockMenus['rest-3'],
    reviews: restaurantToReviewMap['rest-3'],
  },
  {
    id: 'rest-4',
    name: 'กรีนแอนด์เฟรช',
    cuisine: 'อาหารเพื่อสุขภาพ',
    rating: 4.9,
    reviewsCount: 95,
    deliveryTime: 20,
    deliveryFee: 25,
    imageUrl: 'restaurant-4',
    imageHint: 'salad cafe',
    menu: mockMenus['rest-4'],
    reviews: restaurantToReviewMap['rest-4'],
  },
  {
    id: 'rest-5',
    name: 'Lung-Frame คาเฟ่',
    cuisine: 'คาเฟ่',
    rating: 5.0,
    reviewsCount: 10,
    deliveryTime: 15,
    deliveryFee: 20,
    imageUrl: 'restaurant-5',
    imageHint: 'modern cafe',
    menu: mockMenus['rest-5'],
    reviews: restaurantToReviewMap['rest-5'],
  }
];

let mockOrders: Order[] = [];

// --- Data Access Functions ---

export async function getRestaurants(): Promise<Restaurant[]> {
    console.log("Serving mock restaurants");
    return JSON.parse(JSON.stringify(mockRestaurants));
}

export async function getRestaurant(id: string): Promise<Restaurant | undefined> {
    console.log(`Serving mock restaurant ${id}`);
    const restaurant = mockRestaurants.find(r => r.id === id);
    if (!restaurant) return undefined;
    
    // Make sure all properties are up-to-date from the mock source
    restaurant.reviews = restaurantToReviewMap[id] ?? [];
    restaurant.reviewsCount = restaurant.reviews.length;
    restaurant.rating = restaurant.reviews.reduce((acc, review) => acc + review.rating, 0) / (restaurant.reviews.length || 1) || 0;

    return JSON.parse(JSON.stringify(restaurant));
}

export async function getOrders(): Promise<Order[]> {
    console.log("Serving mock orders");
    return JSON.parse(JSON.stringify(mockOrders));
}

export async function getOrder(id: string): Promise<Order | undefined> {
    console.log(`Serving mock order ${id}`);
    const order = mockOrders.find(o => o.id === id);
    if (!order) return undefined;
    return JSON.parse(JSON.stringify(order));
}

type NewOrderPayload = {
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    restaurantId: string;
    restaurantName: string;
    items: CartItem[];
    total: number;
    status: OrderStatus;
    paymentMethod: 'wallet' | 'cod';
}

export async function addOrder(order: NewOrderPayload): Promise<string> {
    const newOrderId = `order-${Date.now()}`;
    const newOrder: Order = {
        id: newOrderId,
        ...order,
        createdAt: new Date(),
    };
    mockOrders.unshift(newOrder); // Add to the beginning of the array
    console.log("Added mock order:", newOrderId);
    return newOrderId;
}

export async function addRestaurant(restaurant: Omit<Restaurant, 'id' | 'menu' | 'reviews' | 'rating' | 'reviewsCount'>): Promise<string> {
    const newRestaurantId = `rest-${Date.now()}`;
    const newRestaurant: Restaurant = {
        id: newRestaurantId,
        ...restaurant,
        menu: [],
        reviews: [],
        rating: 0,
        reviewsCount: 0,
    };
    mockRestaurants.push(newRestaurant);
    console.log("Added mock restaurant:", newRestaurantId);
    return newRestaurantId;
}

export async function addMenuItem(restaurantId: string, item: Omit<MenuItem, 'id'>): Promise<string> {
    const restaurant = mockRestaurants.find(r => r.id === restaurantId);
    if (!restaurant) {
        throw new Error("Restaurant not found");
    }
    const newItemId = `menu-${Date.now()}`;
    const newMenuItem: MenuItem = {
        id: newItemId,
        ...item
    };
    restaurant.menu.push(newMenuItem);
    console.log(`Added mock menu item ${newItemId} to ${restaurantId}`);
    return newItemId;
}
