export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewsCount: number;
  deliveryTime: number;
  deliveryFee: number;
  imageUrl: string;
  imageHint: string;
  menu: MenuItem[];
  reviews: Review[];
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
};

export type OrderStatus = 'กำลังดำเนินการ' | 'จัดส่งแล้ว' | 'ยกเลิก' | 'จัดส่งสำเร็จ';

export type Order = {
  id:string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  paymentMethod: 'wallet' | 'cod';
  createdAt: any; // Firestore Timestamp
  date?: string; // for old data compatibility
};

export type CartItem = {
  item: MenuItem;
  quantity: number;
  restaurantId: string;
};
