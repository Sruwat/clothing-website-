import React, { useState, Suspense, lazy, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Crown } from 'lucide-react';
import { TopNavigation } from './components/TopNavigation';
import { UltraLuxuryHomePage } from './components/UltraLuxuryHomePage';
import { ProductListing } from './components/ProductListing';
import { ProductDetail } from './components/ProductDetail';
import { FloatingAIButton } from './components/FloatingAIButton';
import { CartPage } from './components/CartPage';
import { AuthModal } from './components/AuthModal';
import { AIChatAssistant } from './components/AIChatAssistant';
import { AdminLogin } from './components/AdminLogin';
import { Footer } from './components/Footer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PerformanceMonitor } from './components/PerformanceMonitor';
import { VirtualTryOnModal } from './components/VirtualTryOnModal';
import { MobileNavigation } from './components/MobileNavigation';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { CartItem, User, getProductById } from './utils/productData';
import { AdminSession, getCurrentSession } from './utils/adminAuth';

// Lazy load components to prevent timeout issues
const AIFeaturesPage = lazy(() => import('./components/AIFeaturesPage').then(m => ({ default: m.AIFeaturesPage })));
const CheckoutPage = lazy(() => import('./components/CheckoutPage').then(m => ({ default: m.CheckoutPage })));
const EnhancedUserProfile = lazy(() => import('./components/EnhancedUserProfile').then(m => ({ default: m.EnhancedUserProfile })));
const WishlistPage = lazy(() => import('./components/WishlistPage').then(m => ({ default: m.WishlistPage })));
const AdvancedAdminDashboard = lazy(() => import('./components/AdvancedAdminDashboard').then(m => ({ default: m.AdvancedAdminDashboard })));
const SecretAdminAccess = lazy(() => import('./components/SecretAdminAccess').then(m => ({ default: m.SecretAdminAccess })));
const BlogPage = lazy(() => import('./components/BlogPage').then(m => ({ default: m.BlogPage })));
const AboutUsPage = lazy(() => import('./components/AboutUsPage').then(m => ({ default: m.AboutUsPage })));
const NotificationPage = lazy(() => import('./components/NotificationPage').then(m => ({ default: m.NotificationPage })));
const MessagesPage = lazy(() => import('./components/MessagesPage').then(m => ({ default: m.MessagesPage })));
const CareInstructionsPage = lazy(() => import('./components/CareInstructionsPage').then(m => ({ default: m.CareInstructionsPage })));
const FAQPage = lazy(() => import('./components/FAQPage').then(m => ({ default: m.FAQPage })));
const CareersPage = lazy(() => import('./components/CareersPage').then(m => ({ default: m.CareersPage })));
const PressPage = lazy(() => import('./components/PressPage').then(m => ({ default: m.PressPage })));
const SustainabilityPage = lazy(() => import('./components/SustainabilityPage').then(m => ({ default: m.SustainabilityPage })));
const PrivacyPolicyPage = lazy(() => import('./components/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })));
const TermsOfServicePage = lazy(() => import('./components/TermsOfServicePage').then(m => ({ default: m.TermsOfServicePage })));
const AttirePage = lazy(() => import('./components/AttirePage').then(m => ({ default: m.AttirePage })));
const AccessoriesPage = lazy(() => import('./components/AccessoriesPage').then(m => ({ default: m.AccessoriesPage })));
const FootwearPage = lazy(() => import('./components/FootwearPage').then(m => ({ default: m.FootwearPage })));
const SalePage = lazy(() => import('./components/SalePage').then(m => ({ default: m.SalePage })));
const WomenEthnicPage = lazy(() => import('./components/WomenEthnicPage').then(m => ({ default: m.WomenEthnicPage })));
const MenEthnicPage = lazy(() => import('./components/MenEthnicPage').then(m => ({ default: m.MenEthnicPage })));
const KidsPage = lazy(() => import('./components/KidsPage').then(m => ({ default: m.KidsPage })));
const SizeGuidePage = lazy(() => import('./components/SizeGuidePage').then(m => ({ default: m.SizeGuidePage })));
const ShippingInfoPage = lazy(() => import('./components/ShippingInfoPage').then(m => ({ default: m.ShippingInfoPage })));
const ReturnsExchangePage = lazy(() => import('./components/ReturnsExchangePage').then(m => ({ default: m.ReturnsExchangePage })));
const TrackOrderPage = lazy(() => import('./components/TrackOrderPage').then(m => ({ default: m.TrackOrderPage })));
const ContactUsPage = lazy(() => import('./components/ContactUsPage').then(m => ({ default: m.ContactUsPage })));

type Page = 'home' | 'products' | 'product-detail' | 'profile' | 'cart' | 'ai-features' | 'checkout' | 'wishlist' | 'liked-products' | 'size-guide' | 'shipping-info' | 'returns-exchange' | 'track-order' | 'contact-us' | 'about-us' | 'admin' | 'admin-login' | 'blog' | 'admin-secret-login-2024' | 'notifications' | 'messages' | 'care-instructions' | 'faq' | 'careers' | 'press' | 'sustainability' | 'privacy-policy' | 'terms-of-service' | 'attire' | 'accessories' | 'footwear' | 'women-ethnic' | 'men-ethnic' | 'kids' | 'sale';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isVirtualTryOnOpen, setIsVirtualTryOnOpen] = useState(false);
  const [selectedTryOnProduct, setSelectedTryOnProduct] = useState<string>('');
  const [user, setUser] = useState<User | null>(null);
  const [adminSession, setAdminSession] = useState<AdminSession | null>(getCurrentSession());

  // If the app is opened directly at a path like '/admin-secret-login-2024' or '/admin-login',
  // initialize the internal `currentPage` from the pathname so the SPA can show admin UI when
  // someone visits that URL directly in the browser (useful for development).
  useEffect(() => {
    try {
      const path = window.location.pathname.replace(/^\//, '');
      if (path === 'admin-secret-login-2024' || path === 'admin-login' || path === 'admin') {
        // The type is safe because `Page` includes these string literals
        setCurrentPage(path as any);
      }
    } catch (err) {
      // ignore in non-browser environments
    }
  }, []);

  // Helper functions
  const getNavigation = () => {
    switch (currentPage) {
      case 'products': return () => setCurrentPage('home');
      case 'product-detail': return () => setCurrentPage('products');
      case 'cart': return () => setCurrentPage('home');
      case 'profile': return () => setCurrentPage('home');
      case 'ai-features': return () => setCurrentPage('home');
      case 'checkout': return () => setCurrentPage('cart');
      case 'wishlist': return () => setCurrentPage('home');
      case 'liked-products': return () => setCurrentPage('home');
      case 'size-guide': return () => setCurrentPage('home');
      case 'shipping-info': return () => setCurrentPage('home');
      case 'returns-exchange': return () => setCurrentPage('home');
      case 'track-order': return () => setCurrentPage('home');
      case 'contact-us': return () => setCurrentPage('home');
      case 'about-us': return () => setCurrentPage('home');
      case 'admin': return () => setCurrentPage('home');
      case 'admin-login': return () => setCurrentPage('home');
      case 'admin-secret-login-2024': return () => setCurrentPage('home');
      case 'blog': return () => setCurrentPage('home');
      case 'notifications': return () => setCurrentPage('home');
      case 'messages': return () => setCurrentPage('home');
      case 'care-instructions': return () => setCurrentPage('home');
      case 'faq': return () => setCurrentPage('home');
      case 'careers': return () => setCurrentPage('home');
      case 'press': return () => setCurrentPage('home');
      case 'sustainability': return () => setCurrentPage('home');
      case 'privacy-policy': return () => setCurrentPage('home');
      case 'terms-of-service': return () => setCurrentPage('home');
      case 'attire': return () => setCurrentPage('home');
      case 'accessories': return () => setCurrentPage('home');
      case 'footwear': return () => setCurrentPage('home');
      case 'women-ethnic': return () => setCurrentPage('home');
      case 'men-ethnic': return () => setCurrentPage('home');
      case 'kids': return () => setCurrentPage('home');
      case 'sale': return () => setCurrentPage('home');
      default: return () => setCurrentPage('home');
    }
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('products');
  };

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product-detail');
  };

  const handleAddToCart = (productId: string, size?: string, color?: string) => {
    const product = getProductById(productId);
    if (!product) return;

    const existingItem = cartItems.find(item => 
      item.id === productId && item.size === size && item.color === color
    );
    
    if (existingItem) {
      setCartItems(prev =>
        prev.map(item =>
          item.id === productId && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
      toast.success('Item quantity updated in cart!', {
        description: `${product.name} quantity increased`,
      });
    } else {
      setCartItems(prev => [
        ...prev,
        {
          id: productId,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
          size,
          color
        }
      ]);
      toast.success('Added to cart!', {
        description: `${product.name} has been added to your cart`,
      });
    }
  };

  const handleWishlistToggle = (productId: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    const product = getProductById(productId);
    if (!product) return;

    const isInWishlist = user.wishlist?.includes(productId);
    
    if (isInWishlist) {
      setUser(prev => prev ? {
        ...prev,
        wishlist: prev.wishlist?.filter(id => id !== productId) || []
      } : null);
      toast.success('Removed from wishlist!', {
        description: `${product.name} removed from your wishlist`,
      });
    } else {
      setUser(prev => prev ? {
        ...prev,
        wishlist: [...(prev.wishlist || []), productId]
      } : null);
      toast.success('Added to wishlist!', {
        description: `${product.name} saved for later`,
      });
    }
  };

  const handleCartClick = () => {
    setCurrentPage('cart');
  };

  const handleProfileClick = () => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    setCurrentPage('profile');
  };

  const handleUpdateCartQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (id: string) => {
    const item = cartItems.find(item => item.id === id);
    setCartItems(prev => prev.filter(item => item.id !== id));
    
    if (item) {
      toast.success('Item removed from cart', {
        description: `${item.name} has been removed from your cart`,
      });
    }
  };

  const handleCheckout = () => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    
    setCurrentPage('checkout');
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
  };

  const handleTryOn = (productId: string) => {
    setCurrentPage('ai-features');
  };

  const handleVirtualTryOn = (productId: string) => {
    setSelectedTryOnProduct(productId);
    setIsVirtualTryOnOpen(true);
  };

  const handleAIFeaturesClick = () => {
    setCurrentPage('ai-features');
  };

  const handleHomeClick = () => {
    setCurrentPage('home');
  };

  const handleBuyNow = (productId: string) => {
    const product = getProductById(productId);
    if (!product) return;

    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    // Add item to cart first
    setCartItems([{
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    }]);

    // Navigate to checkout
    setCurrentPage('checkout');
    
    toast.success('Added to cart!', {
      description: 'Proceeding to checkout...',
    });
  };

  const handleOrderComplete = () => {
    // Simulate order completion
    setCartItems([]);
    setCurrentPage('profile');
    
    toast.success('Order placed successfully!', {
      description: 'Thank you for your purchase. You will receive a confirmation email shortly.',
    });
  };

  // Navigation handlers for footer pages
  const handlePageNavigation = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLikedProductsClick = () => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    setCurrentPage('liked-products');
  };

  const handleAdminClick = () => {
    if (adminSession) {
      setCurrentPage('admin');
    } else {
      setCurrentPage('admin-login');
    }
  };

  const handleAdminLogin = (session: AdminSession) => {
    setAdminSession(session);
    setCurrentPage('admin');
  };

  const handleAdminLogout = () => {
    setAdminSession(null);
    setCurrentPage('home');
  };

  const handleBlogClick = () => {
    setCurrentPage('blog');
  };

  const handleNavigate = (page: string) => {
    // Handle secret admin access
    if (page === 'admin-secret-login-2024') {
      if (adminSession) {
        setCurrentPage('admin');
      } else {
        setCurrentPage('admin-secret-login-2024');
      }
    } else {
      setCurrentPage(page as Page);
    }
  };

  const handleSearch = (query: string) => {
    // For now, just navigate to products page with search
    setCurrentPage('products');
    toast.success('Search initiated!', {
      description: `Searching for "${query}"`,
    });
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  
  // Performance optimization: Memoize handler functions
  const memoizedHandlers = React.useMemo(() => ({
    handleCategoryClick,
    handleProductClick,
    handleAddToCart,
    handleWishlistToggle,
    handleVirtualTryOn,
    onPageNavigation: handlePageNavigation,
    onCategoryClick: handleCategoryClick
  }), []);

  // Enhanced page rendering with proper loading states
  const renderPage = () => {
    const commonProps = {
      onBack: getNavigation(),
      onProductClick: handleProductClick,
      onAddToCart: handleAddToCart,
      onWishlistToggle: handleWishlistToggle,
      user: user
    };

    switch (currentPage) {
      case 'home':
        return (
          <UltraLuxuryHomePage
            onProductClick={handleProductClick}
            onCategoryClick={handleCategoryClick}
            user={user}
            onAddToCart={handleAddToCart}
            onWishlistToggle={handleWishlistToggle}
            onVirtualTryOn={handleVirtualTryOn}
          />
        );

      case 'products':
        return (
          <ProductListing
            category={selectedCategory}
            {...commonProps}
          />
        );

      case 'product-detail':
        return (
          <ProductDetail
            productId={selectedProductId}
            onBack={getNavigation()}
            onAddToCart={handleAddToCart}
            onTryOn={handleTryOn}
            onBuyNow={handleBuyNow}
          />
        );

      case 'cart':
        return (
          <CartPage
            cartItems={cartItems}
            onBack={getNavigation()}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveFromCart}
            onCheckout={handleCheckout}
          />
        );

      case 'ai-features':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <AIFeaturesPage
              cartItems={cartItems}
              user={user}
              onBack={getNavigation()}
              onProductClick={handleProductClick}
            />
          </Suspense>
        );

      case 'checkout':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CheckoutPage
              cartItems={cartItems}
              user={user}
              onBack={getNavigation()}
              onOrderComplete={handleOrderComplete}
            />
          </Suspense>
        );

      case 'profile':
        return user ? (
          <Suspense fallback={<LoadingSpinner />}>
            <EnhancedUserProfile
              user={user}
              onBack={getNavigation()}
              onUpdateUser={handleUpdateUser}
            />
          </Suspense>
        ) : null;

      case 'admin':
        return adminSession ? (
          <Suspense fallback={<LoadingSpinner />}>
            <AdvancedAdminDashboard
              session={adminSession}
              onBack={getNavigation()}
              onLogout={handleAdminLogout}
            />
          </Suspense>
        ) : (
          <AdminLogin onLogin={handleAdminLogin} />
        );

      case 'admin-login':
        return <AdminLogin onLogin={handleAdminLogin} />;

      case 'admin-secret-login-2024':
        return adminSession ? (
          <Suspense fallback={<LoadingSpinner />}>
            <AdvancedAdminDashboard
              session={adminSession}
              onBack={getNavigation()}
              onLogout={handleAdminLogout}
            />
          </Suspense>
        ) : (
          <Suspense fallback={<LoadingSpinner />}>
            <SecretAdminAccess
              onAccessGranted={() => setCurrentPage('admin-login')}
              onBack={getNavigation()}
            />
          </Suspense>
        );

      case 'blog':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <BlogPage
              onBack={getNavigation()}
              onProductClick={handleProductClick}
            />
          </Suspense>
        );

      case 'wishlist':
      case 'liked-products':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <WishlistPage {...commonProps} />
          </Suspense>
        );

      case 'size-guide':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <SizeGuidePage onBack={getNavigation()} />
          </Suspense>
        );

      case 'shipping-info':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ShippingInfoPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'returns-exchange':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ReturnsExchangePage onBack={getNavigation()} />
          </Suspense>
        );

      case 'track-order':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <TrackOrderPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'contact-us':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ContactUsPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'about-us':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <AboutUsPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'notifications':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <NotificationPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'messages':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <MessagesPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'care-instructions':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CareInstructionsPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'faq':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <FAQPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'careers':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CareersPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'press':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <PressPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'sustainability':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <SustainabilityPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'privacy-policy':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <PrivacyPolicyPage onBack={getNavigation()} />
          </Suspense>
        );

      case 'terms-of-service':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <TermsOfServicePage onBack={getNavigation()} />
          </Suspense>
        );

      case 'attire':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <AttirePage {...commonProps} />
          </Suspense>
        );

      case 'accessories':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <AccessoriesPage {...commonProps} />
          </Suspense>
        );

      case 'footwear':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <FootwearPage {...commonProps} />
          </Suspense>
        );

      case 'women-ethnic':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <WomenEthnicPage {...commonProps} />
          </Suspense>
        );

      case 'men-ethnic':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <MenEthnicPage {...commonProps} />
          </Suspense>
        );

      case 'kids':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <KidsPage {...commonProps} />
          </Suspense>
        );

      case 'sale':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <SalePage {...commonProps} />
          </Suspense>
        );

      default:
        return (
          <UltraLuxuryHomePage
            onProductClick={handleProductClick}
            onCategoryClick={handleCategoryClick}
            user={user}
            onAddToCart={handleAddToCart}
            onWishlistToggle={handleWishlistToggle}
            onVirtualTryOn={handleVirtualTryOn}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #8B4513 0.5px, transparent 0.5px),
                           radial-gradient(circle at 75% 75%, #A0522D 0.5px, transparent 0.5px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Top Navigation */}
      <TopNavigation
        currentPage={currentPage}
        user={user}
        cartItemsCount={totalCartItems}
        onNavigate={handleNavigate}
        onCategoryClick={handleCategoryClick}
        onLogin={() => setIsAuthModalOpen(true)}
        onLogout={() => setUser(null)}
        onSearch={handleSearch}
      />

        {/* Main Content with Scroll */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] pb-20 lg:pb-0">
          <ErrorBoundary onReset={() => setCurrentPage('home')}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="min-h-full relative"
              >
                <div className="relative z-10">
                  <PerformanceMonitor pageName={currentPage} />
                  {renderPage()}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Enhanced Footer */}
            <Footer 
              onPageNavigation={memoizedHandlers.onPageNavigation}
              onCategoryClick={memoizedHandlers.onCategoryClick}
            />
          </ErrorBoundary>
        </div>

      {/* Floating Elements */}
      <FloatingAIButton onClick={() => setIsChatOpen(true)} />

      <AIChatAssistant
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onProductClick={handleProductClick}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />

      <VirtualTryOnModal
        isOpen={isVirtualTryOnOpen}
        onClose={() => setIsVirtualTryOnOpen(false)}
        product={selectedTryOnProduct ? getProductById(selectedTryOnProduct) ?? null : null}
        onAddToCart={handleAddToCart}
        onWishlistToggle={handleWishlistToggle}
      />

      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'linear-gradient(135deg, #FFFEF7 0%, #FBF8F3 100%)',
            border: '1px solid #8B4513',
            color: '#2D1810',
            boxShadow: '0 10px 25px rgba(139, 69, 19, 0.1)',
            borderRadius: '12px',
          },
        }}
      />

      {/* Mobile Navigation */}
      <MobileNavigation
        currentPage={currentPage}
        cartItemsCount={totalCartItems}
        wishlistCount={user?.wishlist?.length || 0}
        user={user}
        onNavigate={handleNavigate}
        onLogin={() => setIsAuthModalOpen(true)}
      />
    </div>
  );
}