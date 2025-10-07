import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  Save, 
  Eye, 
  Package, 
  FileText, 
  Briefcase, 
  Percent, 
  Megaphone,
  Users,
  ShoppingCart,
  TrendingUp,
  DollarSign
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product, sampleProducts } from '../utils/productData';

interface AdminDashboardProps {
  onBack: () => void;
}

interface AdminProduct extends Product {
  adminId?: string;
}

interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  featured: boolean;
  image: string;
}

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  posted: string;
}

interface Sale {
  id: string;
  title: string;
  description: string;
  discount: number;
  startDate: string;
  endDate: string;
  applicable: string[];
  active: boolean;
}

interface Announcement {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'urgent';
  date: string;
  active: boolean;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<AdminProduct[]>(sampleProducts);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  // Product Management
  const [newProduct, setNewProduct] = useState<Partial<AdminProduct>>({
    name: '',
    price: 0,
    originalPrice: 0,
    category: '',
    description: '',
    image: '',
    images: [],
    has360View: false,
    has3DView: false,
    inStock: true,
    rating: 0,
    reviews: []
  });

  // Blog Management
  const [newBlog, setNewBlog] = useState<Partial<BlogPost>>({
    title: '',
    content: '',
    author: '',
    featured: false,
    image: ''
  });

  // Job Management
  const [newJob, setNewJob] = useState<Partial<Job>>({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    description: '',
    requirements: []
  });

  // Sale Management
  const [newSale, setNewSale] = useState<Partial<Sale>>({
    title: '',
    description: '',
    discount: 0,
    startDate: '',
    endDate: '',
    applicable: [],
    active: true
  });

  // Announcement Management
  const [newAnnouncement, setNewAnnouncement] = useState<Partial<Announcement>>({
    title: '',
    message: '',
    type: 'info',
    active: true
  });

  const addProduct = () => {
    if (newProduct.name && newProduct.price) {
      const product: AdminProduct = {
        ...newProduct,
        id: `product-${Date.now()}`,
        name: newProduct.name!,
        price: newProduct.price!,
        image: newProduct.image || 'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2',
        category: newProduct.category!,
        description: newProduct.description!,
        has360View: newProduct.has360View!,
        has3DView: newProduct.has3DView!,
        inStock: newProduct.inStock!,
        rating: newProduct.rating!,
        reviewCount: Array.isArray(newProduct.reviews) ? newProduct.reviews.length : Number(newProduct.reviews ?? 0),
        reviews: Array.isArray(newProduct.reviews) ? newProduct.reviews : [],
        adminId: 'admin-created'
      };
      setProducts([...products, product]);
      setNewProduct({
        name: '',
        price: 0,
        originalPrice: 0,
        category: '',
        description: '',
        image: '',
        images: [],
        has360View: false,
        has3DView: false,
        inStock: true,
        rating: 0,
        reviews: []
      });
    }
  };

  const addBlog = () => {
    if (newBlog.title && newBlog.content) {
      const blog: BlogPost = {
        ...newBlog,
        id: `blog-${Date.now()}`,
        title: newBlog.title!,
        content: newBlog.content!,
        author: newBlog.author || 'Admin',
        date: new Date().toISOString().split('T')[0],
        featured: newBlog.featured!,
        image: newBlog.image || 'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2'
      };
      setBlogs([...blogs, blog]);
      setNewBlog({
        title: '',
        content: '',
        author: '',
        featured: false,
        image: ''
      });
    }
  };

  const addJob = () => {
    if (newJob.title && newJob.department) {
      const job: Job = {
        ...newJob,
        id: `job-${Date.now()}`,
        title: newJob.title!,
        department: newJob.department!,
        location: newJob.location || 'Remote',
        type: newJob.type!,
        description: newJob.description!,
        requirements: newJob.requirements!,
        posted: new Date().toISOString().split('T')[0]
      };
      setJobs([...jobs, job]);
      setNewJob({
        title: '',
        department: '',
        location: '',
        type: 'Full-time',
        description: '',
        requirements: []
      });
    }
  };

  const addSale = () => {
    if (newSale.title && newSale.discount) {
      const sale: Sale = {
        ...newSale,
        id: `sale-${Date.now()}`,
        title: newSale.title!,
        description: newSale.description!,
        discount: newSale.discount!,
        startDate: newSale.startDate!,
        endDate: newSale.endDate!,
        applicable: newSale.applicable!,
        active: newSale.active!
      };
      setSales([...sales, sale]);
      setNewSale({
        title: '',
        description: '',
        discount: 0,
        startDate: '',
        endDate: '',
        applicable: [],
        active: true
      });
    }
  };

  const addAnnouncement = () => {
    if (newAnnouncement.title && newAnnouncement.message) {
      const announcement: Announcement = {
        ...newAnnouncement,
        id: `announcement-${Date.now()}`,
        title: newAnnouncement.title!,
        message: newAnnouncement.message!,
        type: newAnnouncement.type!,
        date: new Date().toISOString().split('T')[0],
        active: newAnnouncement.active!
      };
      setAnnouncements([...announcements, announcement]);
      setNewAnnouncement({
        title: '',
        message: '',
        type: 'info',
        active: true
      });
    }
  };

  const stats = {
    totalProducts: products.length,
    totalBlogs: blogs.length,
    totalJobs: jobs.length,
    activeSales: sales.filter(s => s.active).length,
    activeAnnouncements: announcements.filter(a => a.active).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF9F6] to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-lg border-b border-[#d4af37]/20"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={onBack}
                className="border-[#4B1E1E] text-[#4B1E1E] hover:bg-[#4B1E1E] hover:text-white"
              >
                ← Back to Site
              </Button>
              <div>
                <h1 className="text-2xl font-serif text-[#4B1E1E]">
                  TrendyNaari <span className="text-[#d4af37]">Admin</span>
                </h1>
                <p className="text-sm text-gray-600">Manage your e-commerce platform</p>
              </div>
            </div>
            <Badge className="bg-[#d4af37] text-[#4B1E1E]">
              Administrator Panel
            </Badge>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <TabsList className="grid w-full grid-cols-6 mb-8 bg-white shadow-lg">
              <TabsTrigger value="dashboard" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="products" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Products
              </TabsTrigger>
              <TabsTrigger value="blogs" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Blogs
              </TabsTrigger>
              <TabsTrigger value="jobs" className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Jobs
              </TabsTrigger>
              <TabsTrigger value="sales" className="flex items-center gap-2">
                <Percent className="h-4 w-4" />
                Sales
              </TabsTrigger>
              <TabsTrigger value="announcements" className="flex items-center gap-2">
                <Megaphone className="h-4 w-4" />
                Announcements
              </TabsTrigger>
            </TabsList>
          </motion.div>

          {/* Dashboard Overview */}
          <TabsContent value="dashboard">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {[
                  { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'from-blue-500 to-blue-600' },
                  { label: 'Blog Posts', value: stats.totalBlogs, icon: FileText, color: 'from-green-500 to-green-600' },
                  { label: 'Job Openings', value: stats.totalJobs, icon: Briefcase, color: 'from-purple-500 to-purple-600' },
                  { label: 'Active Sales', value: stats.activeSales, icon: Percent, color: 'from-orange-500 to-orange-600' },
                  { label: 'Announcements', value: stats.activeAnnouncements, icon: Megaphone, color: 'from-red-500 to-red-600' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-full bg-gradient-to-r ${stat.color}`}>
                            <stat.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">{stat.label}</p>
                            <p className="text-2xl font-bold text-[#4B1E1E]">{stat.value}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#4B1E1E]">
                      <TrendingUp className="h-5 w-5 text-[#d4af37]" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { label: 'Add New Product', action: () => setActiveTab('products'), icon: Plus },
                      { label: 'Create Blog Post', action: () => setActiveTab('blogs'), icon: FileText },
                      { label: 'Post Job Opening', action: () => setActiveTab('jobs'), icon: Briefcase },
                      { label: 'Create Sale Campaign', action: () => setActiveTab('sales'), icon: Percent }
                    ].map((action, index) => (
                      <motion.div
                        key={action.label}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Button
                          variant="outline"
                          onClick={action.action}
                          className="w-full justify-start gap-3 hover:bg-[#d4af37]/10 hover:border-[#d4af37]"
                        >
                          <action.icon className="h-4 w-4" />
                          {action.label}
                        </Button>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#4B1E1E]">
                      <DollarSign className="h-5 w-5 text-[#d4af37]" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <p className="text-sm">New product added: Royal Silk Saree</p>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <p className="text-sm">Blog post published: Fashion Trends 2024</p>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <p className="text-sm">Sale campaign activated: Festive Collection</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </TabsContent>

          {/* Products Management */}
          <TabsContent value="products">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#4B1E1E]">
                    <Plus className="h-5 w-5 text-[#d4af37]" />
                    Add New Product
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Product Name"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    />
                    <Input
                      placeholder="Category"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    />
                    <Input
                      type="number"
                      placeholder="Price"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                    />
                    <Input
                      type="number"
                      placeholder="Original Price"
                      value={newProduct.originalPrice}
                      onChange={(e) => setNewProduct({ ...newProduct, originalPrice: Number(e.target.value) })}
                    />
                    <Input
                      placeholder="Image URL"
                      value={newProduct.image}
                      onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    />
                    <div className="flex gap-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={newProduct.has360View}
                          onChange={(e) => setNewProduct({ ...newProduct, has360View: e.target.checked })}
                        />
                        360° View
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={newProduct.has3DView}
                          onChange={(e) => setNewProduct({ ...newProduct, has3DView: e.target.checked })}
                        />
                        3D View
                      </label>
                    </div>
                  </div>
                  <Textarea
                    placeholder="Product Description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  />
                  <Button
                    onClick={addProduct}
                    className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </CardContent>
              </Card>

              {/* Product List */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#4B1E1E]">
                    <Package className="h-5 w-5 text-[#d4af37]" />
                    Product Catalog ({products.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.02 }}
                        className="border rounded-lg p-4 bg-white shadow-sm"
                      >
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-32 object-cover rounded mb-3"
                        />
                        <h4 className="font-medium text-[#4B1E1E] mb-1">{product.name}</h4>
                        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                        <p className="text-lg font-semibold text-[#d4af37] mb-3">₹{product.price.toLocaleString()}</p>
                        <div className="flex gap-2">
                          {product.has360View && <Badge variant="secondary">360°</Badge>}
                          {product.has3DView && <Badge variant="secondary">3D</Badge>}
                          {product.adminId && <Badge className="bg-[#d4af37] text-[#4B1E1E]">Admin</Badge>}
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Similar content for other tabs... */}
          
          {/* Blogs Management */}
          <TabsContent value="blogs">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#4B1E1E]">
                    <Plus className="h-5 w-5 text-[#d4af37]" />
                    Create New Blog Post
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Blog Title"
                      value={newBlog.title}
                      onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    />
                    <Input
                      placeholder="Author Name"
                      value={newBlog.author}
                      onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
                    />
                    <Input
                      placeholder="Featured Image URL"
                      value={newBlog.image}
                      onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                    />
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={newBlog.featured}
                        onChange={(e) => setNewBlog({ ...newBlog, featured: e.target.checked })}
                      />
                      Featured Post
                    </label>
                  </div>
                  <Textarea
                    placeholder="Blog Content"
                    rows={6}
                    value={newBlog.content}
                    onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                  />
                  <Button
                    onClick={addBlog}
                    className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Publish Blog
                  </Button>
                </CardContent>
              </Card>

              {/* Blog List */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#4B1E1E]">
                    <FileText className="h-5 w-5 text-[#d4af37]" />
                    Published Blogs ({blogs.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {blogs.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No blog posts yet. Create your first blog post above!</p>
                  ) : (
                    <div className="space-y-4">
                      {blogs.map((blog) => (
                        <motion.div
                          key={blog.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="border rounded-lg p-4 bg-white shadow-sm"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-medium text-[#4B1E1E] mb-1">{blog.title}</h4>
                              <p className="text-sm text-gray-600 mb-2">By {blog.author} • {blog.date}</p>
                              <p className="text-sm text-gray-700 line-clamp-2">{blog.content}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              {blog.featured && <Badge className="bg-[#d4af37] text-[#4B1E1E]">Featured</Badge>}
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Similar implementation for Jobs, Sales, and Announcements tabs... */}
          
          <TabsContent value="jobs">
            <div className="text-center text-gray-500 py-8">
              Jobs management coming soon...
            </div>
          </TabsContent>

          <TabsContent value="sales">
            <div className="text-center text-gray-500 py-8">
              Sales management coming soon...
            </div>
          </TabsContent>

          <TabsContent value="announcements">
            <div className="text-center text-gray-500 py-8">
              Announcements management coming soon...
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}