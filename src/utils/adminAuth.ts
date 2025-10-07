// Admin Authentication & Authorization System
export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'super_admin' | 'admin' | 'manager';
  permissions: string[];
  lastLogin?: string;
  isActive: boolean;
}

export interface AdminSession {
  user: AdminUser;
  token: string;
  expiresAt: Date;
}

// Mock admin users - In production, this would be in a secure database
const adminUsers: AdminUser[] = [
  {
    id: 'admin-001',
    username: 'admin',
    email: 'admin@trendingcloset.com',
    role: 'super_admin',
    permissions: ['products', 'orders', 'users', 'analytics', 'settings', 'blog', 'erp', 'crm'],
    isActive: true
  },
  {
    id: 'admin-002',
    username: 'manager',
    email: 'manager@trendingcloset.com',
    role: 'manager',
    permissions: ['products', 'orders', 'users', 'blog'],
    isActive: true
  }
];

// Session storage (in production, use secure HTTP-only cookies)
let currentSession: AdminSession | null = null;

export const authenticateAdmin = async (username: string, password: string): Promise<AdminSession | null> => {
  // Toggle between mock and real backend using a window flag
  const USE_API = typeof window !== 'undefined' && (window as any).__USE_API__ === true;

  if (USE_API) {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (!res.ok) return null;
      const data = await res.json();
      const token: string = data.token;
      const session: AdminSession = {
        user: {
          id: `remote-${username}`,
          username,
          email: `${username}@example.com`,
          role: username === 'admin' ? 'super_admin' : 'manager',
          permissions: username === 'admin' ? ['products','orders','users','analytics','settings','blog','erp','crm'] : ['products','orders','users','blog'],
          isActive: true,
        },
        token,
        expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000)
      };
      currentSession = session;
      return session;
    } catch (err) {
      console.error('Admin API login failed', err);
      return null;
    }
  }

  // Fallback to mock/local credentials
  const hardcodedCredentials = {
    'admin': 'admin123',
    'manager': 'manager123'
  };

  if (hardcodedCredentials[username as keyof typeof hardcodedCredentials] === password) {
    const user = adminUsers.find(u => u.username === username);
    if (user && user.isActive) {
      const session: AdminSession = {
        user: { ...user, lastLogin: new Date().toISOString() },
        token: `token-${Date.now()}-${Math.random()}`,
        expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000) // 8 hours
      };
      currentSession = session;
      return session;
    }
  }
  return null;
};

export const getCurrentSession = (): AdminSession | null => {
  if (currentSession && currentSession.expiresAt > new Date()) {
    return currentSession;
  }
  return null;
};

export const logoutAdmin = (): void => {
  currentSession = null;
};

export const hasPermission = (permission: string): boolean => {
  const session = getCurrentSession();
  return session ? session.user.permissions.includes(permission) : false;
};

// Admin Access Instructions
export const ADMIN_ACCESS_INSTRUCTIONS = `
## How to Access Admin Panel

### Step 1: Navigate to Admin URL
- Go to the website
- Add '/admin' to the URL or click the hidden admin link
- Admin panel is hidden from main navigation for security

### Step 2: Authentication
Use one of these credentials:

**Super Admin:**
- Username: admin
- Password: admin123
- Full access to all features

**Manager:**
- Username: manager  
- Password: manager123
- Limited access to products, orders, users, and blog

### Step 3: Features Available
- **Dashboard**: Analytics and overview
- **Products**: Add/edit products with file uploads, 360° views
- **Orders**: Manage all orders and tracking
- **Users**: Customer management (CRM)
- **Analytics**: Sales reports and insights
- **Blog**: Content management system
- **ERP**: Inventory and stock management
- **Settings**: Platform configuration

### Step 4: Security Features
- Session timeout after 8 hours
- Role-based access control
- Audit logs for all actions
- Secure file uploads

### Note:
This is a demo implementation. In production:
- Use proper password hashing (bcrypt)
- Implement JWT tokens
- Add two-factor authentication
- Use HTTPS only
- Store credentials in secure database
`;