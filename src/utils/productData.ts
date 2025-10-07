export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  discount?: number;
  isTrending?: boolean;
  videos?: string[];
  category: string;
  subcategory?: string;
  description: string;
  rating: number;
  reviews?: ProductReview[];
  reviewCount: number;
  inStock: boolean;
  stockCount?: number;
  soldCount?: number;
  brand?: string;
  sku?: string;
  sizes?: string[];
  colors?: string[];
  color?: string;
  fabric?: string;
  occasion?: string;
  care?: string[];
  features?: string[];
  isBestSeller?: boolean;
  isNew?: boolean;
  has360View?: boolean;
  has3DView?: boolean;
  dateAdded?: string;
  lastUpdated?: string;
  publishedOnMarketplaces?: {
    amazon: boolean;
    flipkart: boolean;
    meesho: boolean;
  };
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
}

export interface ProductReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
  images?: string[];
}

export interface StockMovement {
  id: string;
  productId: string;
  type: 'in' | 'out';
  quantity: number;
  date: string;
  reason: string;
  reference?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
  addresses?: Address[];
  // convenience singular address used in some components
  address?: Address;
  orders?: Order[] | string[];
  wishlist?: string[];
  preferences?: {
    notifications?: boolean;
    newsletter?: boolean;
    sms?: boolean;
    categories?: string[];
    occasions?: string[];
    priceRange?: [number, number];
    sizes?: string[];
  };
  styleProfile?: {
    dominant_style?: string;
    preferred_colors?: string[];
    style_insights?: string[];
  };
  measurements?: {
    height?: number;
    weight?: number;
    bust?: number;
    waist?: number;
    hip?: number;
  };
  membershipLevel?: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  membershipBenefits?: string[];
  loyaltyPoints?: number;
  joinDate?: string;
  lastActive?: string;
  totalSpent?: number;
  orderHistory?: string[];
  personalStylist?: {
    assigned: boolean;
    stylistName: string;
    nextSession?: string;
  };
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  name: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
  address: Address;
}

// Product categories for Trending Closet
export const categories = [
  // Attire Categories
  { id: 'women-ethnic', name: 'Women Ethnic', image: '', parent: 'attire', subcategories: ['Kurti', 'Lehenga', 'Saree'] },
  { id: 'women-western', name: 'Women Western', image: '', parent: 'attire', subcategories: ['Dresses', 'Tops', 'Jeans'] },
  { id: 'men-casual', name: 'Men Casual', image: '', parent: 'attire', subcategories: ['T-Shirts', 'Shirts', 'Jeans'] },
  { id: 'men-ethnic', name: 'Men Ethnic', image: '', parent: 'attire', subcategories: ['Kurtas', 'Sherwanis', 'Dhoti'] },
  { id: 'men-formal', name: 'Men Formal', image: '', parent: 'attire', subcategories: ['Suits', 'Blazers', 'Formal Shirts'] },
  { id: 'kids-boys', name: 'Kids Boys', image: '', parent: 'attire', subcategories: ['T-Shirts', 'Shorts', 'Ethnic Wear'] },
  { id: 'kids-girls', name: 'Kids Girls', image: '', parent: 'attire', subcategories: ['Dresses', 'Tops', 'Ethnic Wear'] },
  
  // Accessories Categories
  { id: 'bags', name: 'Bags', image: '', parent: 'accessories' },
  { id: 'jewelry', name: 'Jewelry', image: '', parent: 'accessories' },
  { id: 'sunglasses', name: 'Sunglasses', image: '', parent: 'accessories' },
  { id: 'belts', name: 'Belts', image: '', parent: 'accessories' },
  { id: 'watches', name: 'Watches', image: '', parent: 'accessories' },
  
  // Footwear Categories
  { id: 'women-footwear', name: 'Women Footwear', image: '', parent: 'footwear', subcategories: ['Heels', 'Flats', 'Sneakers', 'Ethnic'] },
  { id: 'men-footwear', name: 'Men Footwear', image: '', parent: 'footwear', subcategories: ['Formal', 'Casual', 'Sneakers', 'Ethnic'] },
  { id: 'kids-footwear', name: 'Kids Footwear', image: '', parent: 'footwear', subcategories: ['School Shoes', 'Sneakers', 'Sandals'] },
];

export const mainCategories = [
  { id: 'attire', name: 'Attire', description: 'Ethnic & Western Wear for All', image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800' },
  { id: 'accessories', name: 'Accessories', description: 'Complete Your Look', image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800' },
  { id: 'footwear', name: 'Footwear', description: 'Step Out in Style', image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3d?q=80&w=800' },
];

// Sample product reviews (optimized)
export const sampleReviews: ProductReview[] = [
  {
    id: 'review-1',
    userId: 'user-1',
    userName: 'Priya Sharma',
    userAvatar: 'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzU4NTQyMzQzfDA&ixlib=rb-4.1.0&q=80&w=200',
    rating: 5,
    title: 'Absolutely Beautiful!',
    comment: 'This saree exceeded my expectations. The silk quality is amazing and the golden work is so intricate. Perfect for my wedding.',
    date: '2024-01-15',
    verified: true,
    helpful: 24
  },
  {
    id: 'review-2',
    userId: 'user-2',
    userName: 'Anita Rao',
    rating: 4,
    title: 'Great quality, quick delivery',
    comment: 'Beautiful saree, exactly as shown in pictures. The 360° view feature helped me make the right choice.',
    date: '2024-01-10',
    verified: true,
    helpful: 18
  },
  {
    id: 'review-3',
    userId: 'user-3',
    userName: 'Kavya Reddy',
    rating: 5,
    title: 'Worth every penny',
    comment: 'The fabric quality is exceptional. Received so many compliments when I wore it to a wedding.',
    date: '2024-01-08',
    verified: true,
    helpful: 32
  }
];

// Optimized product data (reduced from original)
export const sampleProducts: Product[] = [
  // Women Ethnic (3 products)
  {
    id: 'women-ethnic-saree-1',
    name: 'Banarasi Silk Saree - Maroon',
    price: 12999,
    originalPrice: 15999,
    image: 'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Women Ethnic',
    subcategory: 'Saree',
    fabric: 'Silk',
    color: 'Maroon Gold',
    description: 'Handloom Banarasi silk saree with zari border.',
    rating: 4.8,
    reviews: sampleReviews.slice(0, 2),
    reviewCount: 120,
    inStock: true,
    stockCount: 10,
    brand: 'Heritage'
  },
  {
    id: 'women-ethnic-kurti-1',
    name: 'Comfort Cotton Kurti - Blue',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1599584082894-52c6d8fc48c6?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1599584082894-52c6d8fc48c6?q=80&w=800',
      'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Women Ethnic',
    subcategory: 'Kurti',
    fabric: 'Cotton',
    color: 'Blue',
    description: 'Easy-care printed cotton kurti.',
    rating: 4.3,
    reviews: sampleReviews.slice(1, 3),
    reviewCount: 48,
    inStock: true,
    stockCount: 22,
    brand: 'Everyday'
  },
  {
    id: 'women-ethnic-lehenga-1',
    name: 'Embroidered Lehenga - Peach',
    price: 21999,
    image: 'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?q=80&w=800',
      'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Women Ethnic',
    subcategory: 'Lehenga',
    fabric: 'Georgette',
    color: 'Peach',
    description: 'Bridal-style lehenga with detailed embroidery.',
    rating: 4.9,
    reviews: sampleReviews.slice(0, 1),
    reviewCount: 30,
    inStock: true,
    stockCount: 6,
    brand: 'Bridal'
  },

  // Women Western (3 products)
  {
    id: 'women-western-dress-1',
    name: 'Floral Maxi Dress - Summer',
    price: 2599,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
      'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Women Western',
    subcategory: 'Dresses',
    fabric: 'Cotton',
    color: 'Floral',
    description: 'Breezy maxi dress for warm days.',
    rating: 4.4,
    reviewCount: 20,
    inStock: true,
    stockCount: 14,
    brand: 'Breeze'
  },
  {
    id: 'women-western-top-1',
    name: 'Ruffle Blouse - White',
    price: 999,
    image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Women Western',
    subcategory: 'Tops',
    fabric: 'Linen',
    color: 'White',
    description: 'Smart ruffle blouse for work and casual.',
    rating: 4.2,
    reviewCount: 10,
    inStock: true,
    stockCount: 24,
    brand: 'Modern'
  },
  {
    id: 'women-western-jeans-1',
    name: 'High-Rise Jeans',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Women Western',
    subcategory: 'Jeans',
    fabric: 'Denim',
    color: 'Blue',
    description: 'Comfort-stretch high-rise jeans.',
    rating: 4.3,
    reviewCount: 16,
    inStock: true,
    stockCount: 20,
    brand: 'DenimCo'
  },

  // Men Ethnic (3 products)
  {
    id: 'men-ethnic-kurta-1',
    name: 'Silk Kurta - Cream',
    price: 4599,
    image: 'https://images.unsplash.com/photo-1744551358303-46edae8b374b?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1744551358303-46edae8b374b?q=80&w=800',
      'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Ethnic',
    subcategory: 'Kurtas',
    fabric: 'Silk',
    color: 'Cream',
    description: 'Traditional kurta set for festivities.',
    rating: 4.5,
    reviewCount: 12,
    inStock: true,
    stockCount: 15,
    brand: 'Gents'
  },
  {
    id: 'men-ethnic-sherwani-1',
    name: 'Embroidered Sherwani',
    price: 18999,
    image: 'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?q=80&w=800',
      'https://images.unsplash.com/photo-1744551358303-46edae8b374b?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Ethnic',
    subcategory: 'Sherwanis',
    fabric: 'Silk Blend',
    color: 'Gold',
    description: 'Occasion wear sherwani with fine embroidery.',
    rating: 4.6,
    reviewCount: 8,
    inStock: true,
    stockCount: 5,
    brand: 'Royal'
  },
  {
    id: 'men-ethnic-dhoti-1',
    name: 'Kurta with DhotI - White',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1744551358303-46edae8b374b?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1744551358303-46edae8b374b?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Ethnic',
    subcategory: 'Dhoti',
    fabric: 'Cotton',
    color: 'White',
    description: 'Comfortable kurta-dhoti set for traditional events.',
    rating: 4.2,
    reviewCount: 6,
    inStock: true,
    stockCount: 12,
    brand: 'Tradition'
  },

  // Men Western (3 products)
  {
    id: 'men-western-shirt-1',
    name: 'Casual Oxford Shirt',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Western',
    subcategory: 'Shirts',
    fabric: 'Cotton',
    color: 'Light Blue',
    description: 'Staple oxford shirt for smart casual looks.',
    rating: 4.3,
    reviewCount: 14,
    inStock: true,
    stockCount: 20,
    brand: 'Classic'
  },
  {
    id: 'men-western-jeans-1',
    name: 'Slim Fit Jeans',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Western',
    subcategory: 'Jeans',
    fabric: 'Denim',
    color: 'Indigo',
    description: 'Everyday slim fit jeans with stretch.',
    rating: 4.4,
    reviewCount: 18,
    inStock: true,
    stockCount: 22,
    brand: 'DenimCo'
  },
  {
    id: 'men-western-jacket-1',
    name: 'Lightweight Bomber Jacket',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3d?q=80&w=800',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Western',
    subcategory: 'Jackets',
    fabric: 'Polyester',
    color: 'Olive',
    description: 'Transitional bomber for layering.',
    rating: 4.2,
    reviewCount: 11,
    inStock: true,
    stockCount: 13,
    brand: 'Outer'
  },

  // Kids Ethnic (3 products)
  {
    id: 'kids-ethnic-girls-1',
    name: 'Girls Lehenga Set',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1725465294154-775754d367cc?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1725465294154-775754d367cc?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Ethnic',
    subcategory: 'Girls Ethnic',
    fabric: 'Cotton',
    color: 'Pink',
    description: 'Festive lehenga set for young girls.',
    rating: 4.4,
    reviewCount: 9,
    inStock: true,
    stockCount: 30,
    brand: 'TinyTraditions'
  },
  {
    id: 'kids-ethnic-boys-1',
    name: 'Boys Kurta Pajama',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1725465294154-775754d367cc?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1725465294154-775754d367cc?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Ethnic',
    subcategory: 'Boys Ethnic',
    fabric: 'Cotton',
    color: 'Orange',
    description: 'Comfortable kurta pajama for celebrations.',
    rating: 4.2,
    reviewCount: 7,
    inStock: true,
    stockCount: 28,
    brand: 'TinyTraditions'
  },
  {
    id: 'kids-ethnic-unisex-1',
    name: 'Kids Ethnic Set - Unisex',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1725465294154-775754d367cc?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1725465294154-775754d367cc?q=80&w=800',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3d?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Ethnic',
    subcategory: 'Kids Ethnic',
    fabric: 'Cotton',
    color: 'Multi',
    description: 'Bright and comfortable ethnic sets for kids.',
    rating: 4.1,
    reviewCount: 5,
    inStock: true,
    stockCount: 40,
    brand: 'TinyTraditions'
  },

  // Kids Western (3 products)
  {
    id: 'kids-western-dress-1',
    name: 'Girls Casual Dress',
    price: 899,
    image: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Western',
    subcategory: 'Girls Western',
    fabric: 'Cotton',
    color: 'Yellow',
    description: 'Playful dress for everyday wear.',
    rating: 4.0,
    reviewCount: 6,
    inStock: true,
    stockCount: 35,
    brand: 'KidsCorner'
  },
  {
    id: 'kids-western-top-1',
    name: 'Boys T-Shirt - Graphic',
    price: 499,
    image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Western',
    subcategory: 'Boys Western',
    fabric: 'Cotton',
    color: 'Green',
    description: 'Fun graphic tee for playtime.',
    rating: 4.2,
    reviewCount: 4,
    inStock: true,
    stockCount: 50,
    brand: 'KidsCorner'
  },
  {
    id: 'kids-western-jeans-1',
    name: 'Kids Denim Jeans',
    price: 799,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3d?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Western',
    subcategory: 'Jeans',
    fabric: 'Denim',
    color: 'Blue',
    description: 'Durable denim for active kids.',
    rating: 4.3,
    reviewCount: 7,
    inStock: true,
    stockCount: 30,
    brand: 'KidsCorner'
  }

  ,
  // Additional single products to cover all categories
  {
    id: 'men-casual-tee-1',
    name: 'Men Casual Tee - Stripe',
    price: 599,
    image: 'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Casual',
    subcategory: 'T-Shirts',
    fabric: 'Cotton',
    color: 'Navy',
    description: 'Soft striped tee for everyday casual wear.',
    rating: 4.2,
    reviewCount: 5,
    inStock: true,
    stockCount: 40,
    brand: 'CasualsCo'
  },
  {
    id: 'men-formal-suit-1',
    name: 'Men Formal Suit - Slim',
    price: 15999,
    originalPrice: 19999,
    image: 'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Men Formal',
    subcategory: 'Suits',
    fabric: 'Wool Blend',
    color: 'Charcoal',
    description: 'Tailored slim-fit suit appropriate for formal occasions.',
    rating: 4.6,
    reviewCount: 9,
    inStock: true,
    stockCount: 8,
    brand: 'TailorMade'
  },
  {
    id: 'kids-boys-short-1',
    name: 'Boys Summer Shorts',
    price: 399,
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3d?q=80&w=800',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Boys',
    subcategory: 'Shorts',
    fabric: 'Cotton',
    color: 'Khaki',
    description: 'Comfortable shorts for playtime.',
    rating: 4.0,
    reviewCount: 3,
    inStock: true,
    stockCount: 50,
    brand: 'KidsCorner'
  },
  {
    id: 'kids-girls-dress-1',
    name: 'Girls Party Dress',
    price: 699,
    image: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Kids Girls',
    subcategory: 'Dresses',
    fabric: 'Cotton Blend',
    color: 'Pink',
    description: 'Pretty party dress for young girls.',
    rating: 4.1,
    reviewCount: 4,
    inStock: true,
    stockCount: 35,
    brand: 'KidsCorner'
  },
  {
    id: 'accessories-belt-1',
    name: 'Leather Belt - Brown',
    price: 799,
    image: 'https://images.unsplash.com/photo-1526178617773-6f3c0d6b3d4f?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1526178617773-6f3c0d6b3d4f?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3b?q=80&w=800',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Belts',
    subcategory: 'Leather',
    color: 'Brown',
    description: 'Durable leather belt with classic buckle.',
    rating: 4.2,
    reviewCount: 6,
    inStock: true,
    stockCount: 40,
    brand: 'Buckle'
  },
  {
    id: 'accessories-watch-1',
    name: 'Analog Wrist Watch',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800',
      'https://images.unsplash.com/photo-1520975698511-6f1b2f3b7f3c?q=80&w=800',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800'
    ],
    videos: ['https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'],
    category: 'Watches',
    subcategory: 'Analog',
    color: 'Silver',
    description: 'Classic analog watch with leather strap.',
    rating: 4.4,
    reviewCount: 7,
    inStock: true,
    stockCount: 18,
    brand: 'TimeKeep'
  }
];

// Helper functions
export const getProductById = (id: string): Product | undefined => {
  return sampleProducts.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return sampleProducts.filter(product => 
    product.category.toLowerCase().includes(category.toLowerCase()) ||
    product.subcategory?.toLowerCase().includes(category.toLowerCase())
  );
};

export const getBestSellerProducts = (): Product[] => {
  return sampleProducts.filter(product => product.isBestSeller);
};

export const getNewProducts = (): Product[] => {
  return sampleProducts.filter(product => product.isNew);
};

export const getProductsOnSale = (): Product[] => {
  return sampleProducts.filter(product => product.originalPrice && product.originalPrice > product.price);
};

export const getProductReviews = (productId: string): ProductReview[] => {
  const product = getProductById(productId);
  return product?.reviews || [];
};

export const getRecommendedProducts = (currentProductId: string, limit: number = 4): Product[] => {
  const currentProduct = getProductById(currentProductId);
  if (!currentProduct) return sampleProducts.slice(0, limit);

  // Get products from same category
  const similarProducts = sampleProducts.filter(product => 
    product.id !== currentProductId && 
    product.category === currentProduct.category
  );

  return similarProducts.slice(0, limit);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return sampleProducts.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery) ||
    product.subcategory?.toLowerCase().includes(lowercaseQuery) ||
    product.brand?.toLowerCase().includes(lowercaseQuery)
  );
};

// Sample admin data
export const sampleAdminData = {
  totalProducts: sampleProducts.length,
  totalOrders: 1247,
  totalRevenue: 2847532,
  totalCustomers: 8934,
  recentOrders: [],
  lowStockProducts: sampleProducts.filter(p => (p.stockCount || 0) < 10),
  topSellingProducts: sampleProducts.filter(p => p.isBestSeller).slice(0, 5),
  monthlyStats: {
    revenue: [45000, 52000, 48000, 61000, 55000, 67000],
    orders: [120, 135, 128, 145, 138, 156],
    customers: [89, 94, 87, 102, 95, 108]
  }
};