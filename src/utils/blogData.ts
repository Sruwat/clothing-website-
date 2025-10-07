// Blog Data Management
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  images: string[];
  videos?: string[];
  author: {
    name: string;
    avatar?: string;
    bio?: string;
  };
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'scheduled';
  readTime: number;
  views: number;
  likes: number;
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  count: number;
}

// Sample blog categories
export const blogCategories: BlogCategory[] = [
  {
    id: 'style-guide',
    name: 'Style Guide',
    slug: 'style-guide',
    description: 'Fashion tips and styling advice',
    color: '#8B4513',
    count: 12
  },
  {
    id: 'trends',
    name: 'Fashion Trends',
    slug: 'fashion-trends',
    description: 'Latest fashion trends and updates',
    color: '#A0522D',
    count: 8
  },
  {
    id: 'ethnic-wear',
    name: 'Ethnic Wear',
    slug: 'ethnic-wear',
    description: 'Traditional Indian fashion and culture',
    color: '#D2691E',
    count: 15
  },
  {
    id: 'occasions',
    name: 'Occasion Wear',
    slug: 'occasion-wear',
    description: 'Perfect outfits for every occasion',
    color: '#B8860B',
    count: 10
  },
  {
    id: 'virtual-try-on',
    name: 'Virtual Try-On',
    slug: 'virtual-try-on',
    description: 'Technology and fashion innovation',
    color: '#CD853F',
    count: 6
  }
];

// Sample blog posts
export const sampleBlogPosts: BlogPost[] = [
  {
    id: 'blog-001',
    title: 'The Ultimate Guide to Virtual Try-On: Revolutionizing Your Shopping Experience',
    slug: 'ultimate-guide-virtual-try-on',
    excerpt: 'Discover how virtual try-on technology is changing the way we shop for clothes. Learn about the benefits, how it works, and why Trending Closet leads in this innovation.',
    content: `
# The Ultimate Guide to Virtual Try-On: Revolutionizing Your Shopping Experience

## Introduction

In today's digital age, shopping for clothes online has become more sophisticated than ever. At **Trending Closet**, we're proud to introduce cutting-edge virtual try-on technology that's transforming how you discover and experience fashion.

## What is Virtual Try-On?

Virtual try-on technology uses advanced AI and computer vision to let you see how clothes will look on you before making a purchase. Our system analyzes your body measurements and creates a realistic representation of how garments will fit and flow.

## How Does It Work at Trending Closet?

### Step 1: Body Scanning
- Upload a full-body photo or use our guided measurement tool
- Our AI creates a 3D avatar matching your proportions
- Measurements are stored securely for future use

### Step 2: Garment Visualization
- Select any product with 360° view capability
- Watch as the garment appears on your virtual avatar
- See how fabrics drape and move in real-time

### Step 3: Customization
- Try different sizes and colors
- Mix and match accessories
- Save your favorite combinations

## Benefits of Virtual Try-On

### For Customers:
- **Reduced Returns**: 67% fewer returns when using virtual try-on
- **Better Fit**: Accurate size recommendations
- **Time Saving**: No need to visit physical stores
- **Confidence**: Know exactly how you'll look before buying

### For the Environment:
- Reduced carbon footprint from returns
- Less packaging waste
- Sustainable fashion choices

## The Technology Behind It

Our virtual try-on system uses:
- **Machine Learning**: Continuously improving fit algorithms
- **Computer Vision**: Accurate body measurement analysis
- **3D Modeling**: Realistic fabric simulation
- **Cloud Computing**: Fast, reliable processing

## Getting Started with Virtual Try-On

1. **Create Your Profile**: Add basic measurements
2. **Upload Photos**: Front and side view photos work best
3. **Start Trying**: Browse products with the 360° icon
4. **Share & Save**: Save looks and share with friends

## Tips for Best Results

- Use good lighting when taking photos
- Wear fitted clothing for accurate measurements
- Stand straight against a plain background
- Update measurements if your size changes

## The Future of Fashion

Virtual try-on is just the beginning. We're working on:
- **AR Integration**: Try clothes using your phone camera
- **Social Features**: Share looks with friends and get feedback
- **AI Styling**: Personalized outfit recommendations
- **Seasonal Adaptation**: See how clothes look in different weather

## Why Choose Trending Closet?

- **Most Accurate**: Industry-leading fit algorithms
- **Largest Selection**: 360° view on 1000+ products
- **Privacy First**: Your data is encrypted and secure
- **24/7 Support**: Expert styling assistance available

## Conclusion

Virtual try-on technology represents the future of online fashion retail. At Trending Closet, we're committed to providing you with the most advanced, accurate, and user-friendly experience possible.

Ready to experience the future of fashion? Start your virtual try-on journey today!

---

*Have questions about virtual try-on? Contact our 24/7 support team or visit our help center for detailed guides and tutorials.*
    `,
    featuredImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwdGVjaG5vbG9neSUyMEFJfGVufDF8fHx8MTc1ODU0MzM4Nnww&ixlib=rb-4.1.0&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwdGVjaG5vbG9neSUyMEFJfGVufDF8fHx8MTc1ODU0MzM4Nnww&ixlib=rb-4.1.0&q=80&w=800',
      'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzU4NTQyMzQzfDA&ixlib=rb-4.1.0&q=80&w=600',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBkcmVzcyUyMHdvbWVufGVufDF8fHx8MTc1ODU0MzM3NXww&ixlib=rb-4.1.0&q=80&w=600'
    ],
    author: {
      name: 'Trending Closet Team',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b8e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTg1NDM0MDB8MA&ixlib=rb-4.1.0&q=80&w=100',
      bio: 'Fashion technology experts at Trending Closet'
    },
    category: 'virtual-try-on',
    tags: ['Virtual Try-On', 'AI', 'Technology', 'Shopping', 'Fashion Tech'],
    publishedAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    status: 'published',
    readTime: 8,
    views: 1250,
    likes: 89,
    seo: {
      metaTitle: 'Virtual Try-On Guide - Trending Closet Fashion Technology',
      metaDescription: 'Learn how virtual try-on works at Trending Closet. Revolutionary AI technology for perfect fit and style.',
      keywords: ['virtual try-on', 'fashion technology', 'AI shopping', 'online fitting']
    }
  },
  {
    id: 'blog-002',
    title: 'Ethnic Fusion: Blending Traditional and Modern Indian Fashion',
    slug: 'ethnic-fusion-traditional-modern-fashion',
    excerpt: 'Explore the beautiful world of Indo-Western fashion. Learn how to mix traditional Indian elements with contemporary styles for a unique, modern look.',
    content: `
# Ethnic Fusion: Blending Traditional and Modern Indian Fashion

## The Art of Fusion Fashion

Indian fashion has evolved beautifully over the decades, creating stunning fusion pieces that honor tradition while embracing modernity. At **Trending Closet**, we celebrate this evolution with our curated collection of ethnic fusion wear.

## Understanding Ethnic Fusion

### What is Fusion Fashion?
Fusion fashion combines elements from different cultures, traditions, and styles. In Indian context, it typically means blending traditional Indian garments with Western cuts, fabrics, or styling techniques.

### Popular Fusion Combinations:
- **Saree with Contemporary Blouses**: Modern cuts, off-shoulder designs, crop tops
- **Kurti with Palazzo/Jeans**: Traditional tops with Western bottoms
- **Indo-Western Gowns**: Lehenga silhouettes with gown styling
- **Jacket Lehengas**: Adding blazers or jackets to traditional sets

## Key Fusion Trends for 2024

### 1. Saree Reinvented
- **Pre-stitched Sarees**: Easy to wear, perfect for working women
- **Saree Gowns**: Elegance of saree with comfort of a gown
- **Contemporary Draping**: Modern pleating and styling techniques

### 2. Kurta Evolution
- **Asymmetrical Hemlines**: Modern cuts on traditional silhouettes
- **High-Low Designs**: Contemporary styling with ethnic fabrics
- **Cape Kurtis**: Adding cape elements for dramatic effect

### 3. Lehenga Modernization
- **Lehenga Sarees**: Best of both worlds
- **Crop Top Lehengas**: Contemporary blouse designs
- **Layered Skirts**: Multiple layers for volume and movement

## Styling Tips for Fusion Wear

### Color Coordination
- Mix traditional colors with neutral tones
- Use metallic accents to bridge different elements
- Experiment with color blocking

### Accessorizing Fusion Outfits
- **Traditional Jewelry**: Add authentic Indian pieces
- **Modern Footwear**: Blend ethnic wear with contemporary shoes
- **Handbags**: Mix clutches with ethnic outfits

### Fabric Combinations
- Silk with denim details
- Cotton with lace elements
- Velvet with contemporary cuts

## Occasions for Fusion Fashion

### Office Wear
- Kurti with formal trousers
- Ethnic blazers with Western bottoms
- Subtle fusion pieces for professional settings

### Party Wear
- Indo-Western gowns
- Fusion lehengas
- Contemporary saree styling

### Casual Outings
- Ethnic tops with jeans
- Casual fusion dresses
- Comfort-focused fusion pieces

## Building Your Fusion Wardrobe

### Essential Pieces:
1. **Versatile Kurti**: Can be styled multiple ways
2. **Indo-Western Dress**: Perfect for various occasions
3. **Fusion Palazzo Set**: Comfortable and stylish
4. **Contemporary Saree**: For special events
5. **Ethnic Jacket**: Adds fusion element to any outfit

### Investment Pieces:
- High-quality fusion lehenga
- Designer saree with modern blouse
- Embroidered ethnic jacket
- Fusion jewelry collection

## The Future of Indian Fusion Fashion

### Emerging Trends:
- **Sustainable Fusion**: Eco-friendly fabrics with traditional techniques
- **Tech Integration**: Smart fabrics in traditional silhouettes
- **Global Fusion**: Mixing Indian elements with international styles
- **Gender-Neutral Designs**: Breaking traditional boundaries

## Why Choose Trending Closet for Fusion Fashion?

### Our Promise:
- **Authentic Designs**: Respecting traditional craftsmanship
- **Quality Fabrics**: Premium materials for lasting wear
- **Modern Cuts**: Contemporary styling for today's woman
- **Virtual Try-On**: See how fusion pieces look on you
- **Styling Guidance**: 24/7 expert advice available

## Caring for Fusion Garments

### General Tips:
- Follow care instructions for delicate fabrics
- Store properly to maintain shape
- Professional cleaning for heavy work pieces
- Gentle handling for embroidered elements

## Conclusion

Fusion fashion allows us to honor our heritage while embracing contemporary style. It's about creating a unique identity that reflects both tradition and modernity.

At Trending Closet, we're passionate about bringing you the finest fusion pieces that celebrate the beauty of Indian craftsmanship in contemporary forms.

---

*Explore our fusion collection today and discover your unique style statement with Trending Closet.*
    `,
    featuredImage: 'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzaWxrJTIwc2FyZWUlMjBlbGVnYW50JTIwZ29sZHxlbnwxfHx8fDE3NTg1NDIzMjl8MA&ixlib=rb-4.1.0&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzaWxrJTIwc2FyZWUlMjBlbGVnYW50JTIwZ29sZHxlbnwxfHx8fDE3NTg1NDIzMjl8MA&ixlib=rb-4.1.0&q=80&w=600',
      'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZWhlbmdhJTIwd2VkZGluZyUyMGRyZXNzfGVufDF8fHx8MTc1ODU0MjMzMnww&ixlib=rb-4.1.0&q=80&w=600',
      'https://images.unsplash.com/photo-1599584082894-52c6d8fc48c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBrdXJ0aSUyMGV0aG5pYyUyMHdlYXJ8ZW58MXx8fHwxNzU4NTQyMzM1fDA&ixlib=rb-4.1.0&q=80&w=600'
    ],
    author: {
      name: 'Priya Mehta',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b8e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTg1NDM0MDB8MA&ixlib=rb-4.1.0&q=80&w=100',
      bio: 'Fashion stylist and ethnic wear expert'
    },
    category: 'ethnic-wear',
    tags: ['Ethnic Fashion', 'Fusion Wear', 'Indian Fashion', 'Traditional', 'Modern'],
    publishedAt: '2024-01-10T09:30:00Z',
    updatedAt: '2024-01-10T09:30:00Z',
    status: 'published',
    readTime: 6,
    views: 2150,
    likes: 156,
    seo: {
      metaTitle: 'Ethnic Fusion Fashion Guide - Traditional Meets Modern',
      metaDescription: 'Discover the art of ethnic fusion fashion. Learn to blend traditional Indian wear with modern styles.',
      keywords: ['ethnic fusion', 'Indian fashion', 'traditional wear', 'modern styling']
    }
  },
  {
    id: 'blog-003',
    title: 'Dressing for Every Occasion: Your Complete Style Guide',
    slug: 'dressing-every-occasion-complete-style-guide',
    excerpt: 'Master the art of occasion dressing with our comprehensive guide. From casual brunches to formal galas, learn what to wear and how to style it perfectly.',
    content: `
# Dressing for Every Occasion: Your Complete Style Guide

## Introduction

Knowing what to wear for different occasions is an art that every fashion-conscious person should master. At **Trending Closet**, we believe that the right outfit can boost your confidence and make every moment special.

## The Art of Occasion Dressing

### Why Occasion Dressing Matters
- **First Impressions**: Your outfit speaks before you do
- **Confidence Boost**: Appropriate dressing enhances self-assurance
- **Respect**: Shows consideration for the event and hosts
- **Personal Branding**: Reflects your style and personality

## Decoding Dress Codes

### Casual
- **Examples**: Brunch, shopping, casual dates
- **What to Wear**: Jeans, casual dresses, comfortable shoes
- **Trending Closet Picks**: Cotton kurtis, casual palazzo sets, denim jackets

### Business Casual
- **Examples**: Office meetings, networking events
- **What to Wear**: Blazers, tailored pants, professional tops
- **Trending Closet Picks**: Formal kurtis, ethnic blazers, modest necklines

### Semi-Formal
- **Examples**: Dinner parties, theater, upscale restaurants
- **What to Wear**: Dresses, dress pants with blouses, low heels
- **Trending Closet Picks**: Indo-western dresses, elegant sarees, dressy separates

### Formal
- **Examples**: Galas, award ceremonies, formal dinners
- **What to Wear**: Evening gowns, formal suits, elegant accessories
- **Trending Closet Picks**: Designer lehengas, formal sarees, statement jewelry

### Black Tie
- **Examples**: Weddings, premieres, charity events
- **What to Wear**: Floor-length gowns, tuxedos, formal accessories
- **Trending Closet Picks**: Heavily embellished lehengas, silk sarees, gold jewelry

## Occasion-Specific Style Guide

### Wedding Guest Attire

#### Indian Weddings
- **Mehendi**: Bright colors, comfortable fabrics, floral prints
- **Sangeet**: Sequins, dancing-friendly outfits, bold colors
- **Wedding**: Heavy lehengas, silk sarees, traditional jewelry
- **Reception**: Gowns, cocktail dresses, contemporary styling

#### Western Weddings
- **Avoid**: White, black (traditionally)
- **Choose**: Midi dresses, elegant separates, modest necklines
- **Accessories**: Delicate jewelry, small clutches, comfortable heels

### Work Events

#### Team Meetings
- Smart casual attire
- Comfortable yet professional
- Minimal accessories

#### Client Presentations
- More formal approach
- Neutral colors
- Confident silhouettes

#### Office Parties
- Festive but appropriate
- Add some sparkle
- Comfortable for mingling

### Social Gatherings

#### Dinner Parties
- **Host's Home**: Smart casual to semi-formal
- **Restaurant**: Match the venue's ambiance
- **Outdoor**: Consider weather and terrain

#### Birthday Parties
- **Adult Parties**: Based on venue and time
- **Milestone Birthdays**: More formal
- **Casual Celebrations**: Fun and comfortable

### Seasonal Considerations

#### Summer Events
- Light fabrics: Cotton, linen, chiffon
- Bright colors and pastels
- Breathable shoes
- Sun protection accessories

#### Winter Events
- Layering options
- Rich colors and textures
- Appropriate outerwear
- Weather-appropriate footwear

#### Monsoon Events
- Water-resistant fabrics
- Quick-dry materials
- Minimal electronics/jewelry
- Practical footwear

## Building Your Occasion Wardrobe

### Essential Pieces

#### The Versatile Collection
1. **Little Black Dress**: Works for multiple occasions
2. **Elegant Saree**: Perfect for Indian formal events
3. **Blazer**: Elevates any outfit
4. **Classic White Shirt**: Pairs with everything
5. **Comfortable Heels**: Essential for formal occasions
6. **Statement Necklace**: Transforms simple outfits
7. **Quality Handbag**: Appropriate for day and evening

#### Investment Pieces
- **Designer Lehenga**: For special weddings
- **Silk Saree**: Timeless elegance
- **Cocktail Dress**: For semi-formal events
- **Quality Shoes**: Comfort and style combined
- **Diamond/Gold Jewelry**: Adds luxury to any outfit

### Color Psychology in Occasion Dressing

#### Professional Settings
- **Navy Blue**: Trustworthy, authoritative
- **Black**: Sophisticated, powerful
- **Gray**: Neutral, professional
- **White**: Clean, fresh

#### Social Events
- **Red**: Confident, attention-grabbing
- **Pink**: Feminine, approachable
- **Green**: Calming, natural
- **Gold**: Luxurious, festive

#### Formal Events
- **Deep Colors**: Rich blues, emerald, burgundy
- **Metallics**: Gold, silver, bronze
- **Classic**: Black, navy, deep purple

## Common Occasion Dressing Mistakes

### What to Avoid
- **Overdressing**: Standing out for wrong reasons
- **Underdressing**: Showing disrespect
- **Uncomfortable Shoes**: Affects confidence and posture
- **Wrong Fit**: Ill-fitting clothes look unprofessional
- **Inappropriate Necklines**: Consider the setting
- **Excessive Accessories**: Less is often more

## Styling Tips from Trending Closet Experts

### Quick Fixes
- **Add a Belt**: Defines waist, improves silhouette
- **Layer Jewelry**: Creates visual interest
- **Choose Right Undergarments**: Foundation of any outfit
- **Match Metals**: Consistent jewelry tones
- **Consider Proportions**: Balance fitted and loose pieces

### Emergency Kit
- Safety pins
- Stain remover pen
- Breath mints
- Touch-up makeup
- Comfortable flats
- Small sewing kit

## Virtual Styling at Trending Closet

### Our Services
- **Virtual Try-On**: See how outfits look before events
- **Occasion Consultation**: Expert advice for specific events
- **Complete Styling**: Head-to-toe coordination
- **24/7 Support**: Last-minute styling emergencies

### How It Works
1. Upload event details and photos
2. Get personalized recommendations
3. Virtual try-on with our AI technology
4. Expert styling tips and accessories
5. Complete outfit delivery

## Conclusion

Dressing appropriately for every occasion is a skill that enhances your personal and professional life. With the right wardrobe basics and styling knowledge, you can feel confident and look stunning at any event.

At Trending Closet, we're here to help you navigate every occasion with style and confidence. Our virtual try-on technology and expert styling team ensure you always make the right impression.

---

*Need help choosing the perfect outfit for your next event? Contact our styling team or use our virtual consultation service today!*
    `,
    featuredImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBkcmVzcyUyMHdvbWVufGVufDF8fHx8MTc1ODU0MzM3NXww&ixlib=rb-4.1.0&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBkcmVzcyUyMHdvbWVufGVufDF8fHx8MTc1ODU0MzM3NXww&ixlib=rb-4.1.0&q=80&w=600',
      'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZWhlbmdhJTIwd2VkZGluZyUyMGRyZXNzfGVufDF8fHx8MTc1ODU0MjMzMnww&ixlib=rb-4.1.0&q=80&w=600',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYmFnJTIwYnJvd258ZW58MXx8fHwxNzU4NTQzMzU5fDA&ixlib=rb-4.1.0&q=80&w=600'
    ],
    author: {
      name: 'Anita Rawat',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b8e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbnxlbnwxfHx8fDE3NTg1NDM0MDB8MA&ixlib=rb-4.1.0&q=80&w=100',
      bio: 'Personal stylist and occasion wear specialist'
    },
    category: 'occasions',
    tags: ['Occasion Dressing', 'Style Guide', 'Fashion Tips', 'Wardrobe', 'Professional'],
    publishedAt: '2024-01-08T14:00:00Z',
    updatedAt: '2024-01-08T14:00:00Z',
    status: 'published',
    readTime: 10,
    views: 1890,
    likes: 123,
    seo: {
      metaTitle: 'Complete Occasion Dressing Guide - What to Wear for Every Event',
      metaDescription: 'Master occasion dressing with our complete style guide. Learn what to wear for every event and boost your confidence.',
      keywords: ['occasion dressing', 'style guide', 'what to wear', 'fashion advice', 'dress code']
    }
  }
];

// Blog management functions
export const getBlogPosts = (): BlogPost[] => {
  return sampleBlogPosts.filter(post => post.status === 'published');
};

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return sampleBlogPosts.find(post => post.slug === slug);
};

export const getBlogPostsByCategory = (categorySlug: string): BlogPost[] => {
  return sampleBlogPosts.filter(post => 
    post.category === categorySlug && post.status === 'published'
  );
};

export const getRelatedPosts = (currentPostId: string, limit: number = 3): BlogPost[] => {
  const currentPost = sampleBlogPosts.find(post => post.id === currentPostId);
  if (!currentPost) return [];

  return sampleBlogPosts
    .filter(post => 
      post.id !== currentPostId && 
      post.category === currentPost.category && 
      post.status === 'published'
    )
    .slice(0, limit);
};

export const searchBlogPosts = (query: string): BlogPost[] => {
  const lowercaseQuery = query.toLowerCase();
  return sampleBlogPosts.filter(post =>
    post.status === 'published' && (
      post.title.toLowerCase().includes(lowercaseQuery) ||
      post.excerpt.toLowerCase().includes(lowercaseQuery) ||
      post.content.toLowerCase().includes(lowercaseQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    )
  );
};