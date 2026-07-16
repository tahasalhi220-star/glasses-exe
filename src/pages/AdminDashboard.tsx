import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Package,
  ShoppingCart,
  AlertTriangle,
  Settings as SettingsIcon,
  Plus,
  Trash2,
  Copy,
  Edit,
  SlidersHorizontal,
  Check,
  X,
  Lock,
  ChevronRight,
  LogOut,
  FolderOpen,
  Calendar,
  Archive
} from "lucide-react";
import { Product, Order, Category, Settings, DashboardStats } from "../types";
import UploadManager from "../components/UploadManager";
import { motion, AnimatePresence } from "motion/react";

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  categories: Category[];
  settings: Settings;
  onRefreshData: () => void;
  user: { email: string; name: string; picture: string; token: string } | null;
  onLogin: (username?: string, password?: string) => Promise<any>;
  onLogout: () => void;
}

type TabName = "stats" | "products" | "orders" | "categories" | "settings";

export default function AdminDashboard({
  products,
  orders,
  categories,
  settings,
  onRefreshData,
  user,
  onLogin,
  onLogout,
}: AdminDashboardProps) {
  const isAuthenticated = user !== null && (user.email.toLowerCase() === "tahasalhi220@gmail.com" || user.email.toLowerCase() === "glasses.exemadfk");
  const authToken = user?.token || "";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<TabName>("stats");
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    productsInStock: 0,
    outOfStock: 0,
    newestProductsCount: 0,
  });

  // Product Add/Edit states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formStock, setFormStock] = useState(10);
  const [formOriginalPrice, setFormOriginalPrice] = useState(250);
  const [formSalePrice, setFormSalePrice] = useState(120);
  const [formDiscount, setFormDiscount] = useState(52);
  const [formColors, setFormColors] = useState<string[]>(["Classic Black"]);
  const [formSizes, setFormSizes] = useState<string[]>(["Standard"]);
  const [formImages, setFormImages] = useState<string[]>([]);
  const [colorInput, setColorInput] = useState("");
  const [sizeInput, setSizeInput] = useState("");
  const [formIsActive, setFormIsActive] = useState(true);
  const [formIsFeatured, setFormIsFeatured] = useState(false);

  // Category State
  const [newCategoryName, setNewCategoryName] = useState("");

  // Settings State
  const [setStoreName, setSetStoreName] = useState("");
  const [setLogo, setSetLogo] = useState("");
  const [setWhatsappNumber1, setSetWhatsappNumber1] = useState("");
  const [setWhatsappNumber2, setSetWhatsappNumber2] = useState("");
  const [setInstagramLink, setSetInstagramLink] = useState("");
  const [setTiktokLink, setSetTiktokLink] = useState("");
  const [setFacebookLink, setSetFacebookLink] = useState("");
  const [setContactEmail, setSetContactEmail] = useState("");
  const [setStoreAddress, setSetStoreAddress] = useState("");
  const [setFooterText, setSetFooterText] = useState("");

  const [actionSuccessMsg, setActionSuccessMsg] = useState("");

  // Load stats from server
  const fetchStats = async (token: string) => {
    try {
      const response = await fetch("/api/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      } else if (response.status === 401) {
        onLogout();
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  // Pre-populate settings form
  useEffect(() => {
    if (settings) {
      setSetStoreName(settings.storeName || "");
      setSetLogo(settings.logo || "");
      setSetWhatsappNumber1(settings.whatsappNumber1 || "");
      setSetWhatsappNumber2(settings.whatsappNumber2 || "");
      setSetInstagramLink(settings.instagramLink || "");
      setSetTiktokLink(settings.tiktokLink || "");
      setSetFacebookLink(settings.facebookLink || "");
      setSetContactEmail(settings.contactEmail || "");
      setSetStoreAddress(settings.storeAddress || "");
      setSetFooterText(settings.footerText || "");
    }
  }, [settings]);

  // Sync stats when tab changes to stats
  useEffect(() => {
    if (isAuthenticated && activeTab === "stats" && authToken) {
      fetchStats(authToken);
    }
  }, [activeTab, isAuthenticated, authToken, products, orders]);

  // Trigger stats load whenever authentication status changes
  useEffect(() => {
    if (isAuthenticated && authToken) {
      fetchStats(authToken);
    }
  }, [isAuthenticated, authToken]);

  const handleLoginSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoginError("");
    try {
      await onLogin(username, password);
    } catch (err: any) {
      setLoginError(err?.message || "Invalid username or password.");
    }
  };

  const handleLogout = () => {
    onLogout();
  };

  // Triggers alert feedback banner
  const triggerSuccess = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(""), 3000);
  };

  // Auto calculate discount
  useEffect(() => {
    if (formOriginalPrice > 0) {
      const disc = Math.round(((formOriginalPrice - formSalePrice) / formOriginalPrice) * 100);
      setFormDiscount(Math.max(0, disc));
    }
  }, [formOriginalPrice, formSalePrice]);

  // Open creation modal
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setFormName("");
    setFormDescription("");
    setFormCategory(categories[0]?.name || "Classic");
    setFormStock(10);
    // Mandatory seed pricing criteria
    setFormOriginalPrice(250);
    setFormSalePrice(120);
    setFormDiscount(52);
    setFormColors(["Classic Black"]);
    setFormSizes(["Standard"]);
    setFormImages([]);
    setFormIsActive(true);
    setFormIsFeatured(false);
    setIsFormOpen(true);
  };

  // Open editing modal
  const handleOpenEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormDescription(product.description);
    setFormCategory(product.category);
    setFormStock(product.stock);
    setFormOriginalPrice(product.originalPrice);
    setFormSalePrice(product.salePrice);
    setFormDiscount(product.discount);
    setFormColors(product.colors || ["Classic Black"]);
    setFormSizes(product.sizes || ["Standard"]);
    setFormImages(product.images || []);
    setFormIsActive(product.isActive !== undefined ? product.isActive : true);
    setFormIsFeatured(product.isFeatured !== undefined ? product.isFeatured : false);
    setIsFormOpen(true);
  };

  // Duplicate product
  const handleDuplicateProduct = async (id: string) => {
    try {
      const response = await fetch(`/api/products/duplicate/${id}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (response.ok) {
        triggerSuccess("Product successfully duplicated.");
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Verify: Are you certain you wish to delete this luxury frame?")) return;
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (response.ok) {
        triggerSuccess("Product successfully removed.");
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle archive/visibility of a product
  const handleToggleArchiveProduct = async (product: Product) => {
    try {
      const updatedActive = product.isActive !== undefined ? !product.isActive : false;
      const response = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ isActive: updatedActive }),
      });
      if (response.ok) {
        triggerSuccess(updatedActive ? "Product unarchived (visible on shop)." : "Product archived (hidden from shop).");
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Save/Update product
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: formName,
      description: formDescription,
      category: formCategory,
      stock: formStock,
      originalPrice: formOriginalPrice,
      salePrice: formSalePrice,
      discount: formDiscount,
      colors: formColors,
      sizes: formSizes,
      images: formImages,
      isActive: formIsActive,
      isFeatured: formIsFeatured,
    };

    const url = editingProduct ? `/api/products/${editingProduct.id}` : "/api/products";
    const method = editingProduct ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        triggerSuccess(editingProduct ? "Product details updated." : "New product cataloged.");
        setIsFormOpen(false);
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Categories action
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    try {
      const response = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ name: newCategoryName }),
      });
      if (response.ok) {
        setNewCategoryName("");
        triggerSuccess("Category created.");
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm("Verify category removal?")) return;
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (response.ok) {
        triggerSuccess("Category removed.");
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Orders update status
  const handleUpdateOrderStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        triggerSuccess(`Order status updated to: ${newStatus}`);
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      storeName: setStoreName,
      logo: setLogo,
      whatsappNumber1: setWhatsappNumber1,
      whatsappNumber2: setWhatsappNumber2,
      instagramLink: setInstagramLink,
      tiktokLink: setTiktokLink,
      facebookLink: setFacebookLink,
      contactEmail: setContactEmail,
      storeAddress: setStoreAddress,
      footerText: setFooterText,
    };

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        triggerSuccess("Global brand settings synchronized.");
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Render Login state if not authenticated or not the owner
  if (!user) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-6 py-20 font-sans uppercase">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 to-black pointer-events-none" />
        
        <div className="w-full max-w-md bg-neutral-900/40 backdrop-blur-md border border-neutral-800 p-8 md:p-12 rounded-3xl shadow-2xl relative z-10 text-center space-y-8">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-neutral-800 border border-neutral-700 flex items-center justify-center text-white mx-auto">
              <Lock className="w-5 h-5 stroke-[1.5]" />
            </div>
            <h1 className="text-xl font-bold tracking-[0.2em] text-white">GLASSES.EXE</h1>
            <p className="text-[10px] tracking-widest text-neutral-500 font-mono">
              MANAGEMENT CONSOLE // SECURITY PORTAL
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-5 text-left">
            {loginError && (
              <div className="p-4 bg-red-950/40 border border-red-900/50 text-red-400 text-[10px] font-bold tracking-widest rounded-xl text-center">
                {loginError}
              </div>
            )}

             <div className="space-y-2">
              <label className="text-[9px] font-bold tracking-widest text-neutral-400 font-mono">
                Operator Username //
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-neutral-500 text-white text-xs font-semibold tracking-wider p-4 rounded-xl outline-none transition-colors normal-case"
                placeholder="ENTER USERNAME..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold tracking-widest text-neutral-400 font-mono">
                Secure Password //
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-neutral-500 text-white text-xs font-semibold tracking-wider p-4 rounded-xl outline-none transition-colors normal-case"
                placeholder="ENTER PASSWORD..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white hover:bg-neutral-100 text-neutral-950 text-[10px] font-black tracking-[0.2em] py-4.5 rounded-xl transition-all cursor-pointer shadow-md hover:scale-[1.01] mt-2"
            >
              AUTHORIZE SESSION
            </button>
          </form>

          <p className="text-[8px] font-mono tracking-widest text-neutral-600">
            SECURE PORTAL CORE V2026.GLASSES.EXE
          </p>
        </div>
      </div>
    );
  }

  if (user.email.toLowerCase() !== "tahasalhi220@gmail.com" && user.email.toLowerCase() !== "glasses.exemadfk") {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-6 py-20 font-sans uppercase">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 to-black pointer-events-none" />
        <div className="w-full max-w-md bg-neutral-900/40 backdrop-blur-md border border-red-900/50 p-8 md:p-12 rounded-3xl shadow-2xl relative z-10 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-red-950/50 border border-red-500/30 flex items-center justify-center text-red-500 mx-auto">
            <X className="w-8 h-8 stroke-[1.5]" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold tracking-[0.2em] text-red-500">ACCESS DENIED</h1>
            <p className="text-[10px] tracking-widest text-neutral-400 font-mono">
              ROLE REJECTED // INSUFFICIENT CLEARANCE
            </p>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed font-mono text-center normal-case">
            The account <span className="text-white font-semibold">{user.email}</span> does not have Owner privileges. Only <span className="text-white font-semibold">tahasalhi220@gmail.com</span> is authorized to access this panel.
          </p>
          <div className="pt-4 flex flex-col space-y-3">
            <button
              onClick={onLogout}
              className="w-full bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold tracking-widest py-3 rounded-lg transition-colors cursor-pointer"
            >
              SIGN OUT
            </button>
            <button
              onClick={() => window.location.hash = "#/"}
              className="w-full bg-transparent hover:bg-neutral-800 text-neutral-400 border border-neutral-800 hover:text-white text-[10px] font-bold tracking-widest py-3 rounded-lg transition-colors cursor-pointer"
            >
              RETURN TO SHOP
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-12 font-sans uppercase">
      {/* Success alert header banner */}
      <AnimatePresence>
        {actionSuccessMsg && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[110] bg-neutral-900 border border-neutral-800 text-white text-[10px] font-bold tracking-widest px-6 py-4 flex items-center space-x-2 shadow-2xl rounded-full uppercase"
          >
            <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
            <span>{actionSuccessMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard Top Row Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-neutral-100 pb-8 mb-10">
        <div>
          <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 font-mono block">
            DIGITAL OPERATIONS CONTROL
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
            BRAND DASHBOARD
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 px-5 py-3 rounded-lg text-xs font-bold tracking-widest text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 stroke-[1.5]" />
          <span>Lock Console</span>
        </button>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-100 pb-6 mb-8">
        {[
          { id: "stats", label: "Stats overview", icon: TrendingUp },
          { id: "products", label: "Product stock", icon: Package },
          { id: "orders", label: "Orders ledger", icon: ShoppingCart },
          { id: "categories", label: "Category nodes", icon: FolderOpen },
          { id: "settings", label: "Brand configs", icon: SettingsIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabName)}
              className={`flex items-center space-x-2 px-5 py-3 border rounded-lg text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                isActive
                  ? "bg-neutral-900 text-white border-neutral-900 shadow-md shadow-neutral-900/10"
                  : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-300"
              }`}
            >
              <Icon className="w-4 h-4 stroke-[1.5]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Rendering Tabs */}
      <div className="space-y-6">
        {/* TAB 1: STATISTICS */}
        {activeTab === "stats" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Card 1 */}
              <div className="bg-white border border-neutral-100/90 p-6 rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-2">
                <span className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                  TOTAL PRODUCTS
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black font-mono text-neutral-900">{stats.totalProducts}</span>
                  <span className="text-[10px] text-neutral-400 font-medium">FRAMES</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white border border-neutral-100/90 p-6 rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-2">
                <span className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                  ORDERS SUBMITTED
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black font-mono text-neutral-900">{stats.totalOrders}</span>
                  <span className="text-[10px] text-neutral-400 font-medium">SALES</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white border border-neutral-100/90 p-6 rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-2">
                <span className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                  PRODUCTS IN STOCK
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black font-mono text-neutral-900">{stats.productsInStock}</span>
                  <span className="text-[10px] text-neutral-400 font-medium">AVAILABLE</span>
                </div>
              </div>

              {/* Card 4 */}
              <div className="bg-white border border-neutral-100/90 p-6 rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-2">
                <span className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                  OUT OF STOCK
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black font-mono text-red-600">{stats.outOfStock}</span>
                  <span className="text-[10px] text-red-400 font-medium font-mono">ALERT</span>
                </div>
              </div>

              {/* Card 5 */}
              <div className="bg-white border border-neutral-100/90 p-6 rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-2">
                <span className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                  NEW ARRIVALS (14D)
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black font-mono text-neutral-900">{stats.newestProductsCount}</span>
                  <span className="text-[10px] text-neutral-400 font-medium">ADDED</span>
                </div>
              </div>
            </div>

            {/* Nice descriptive instructions card */}
            <div className="p-8 bg-neutral-900 rounded-[28px] text-white space-y-4 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
              <h3 className="text-sm font-bold tracking-wider">Welcome Operator</h3>
              <p className="text-xs text-neutral-400 uppercase leading-relaxed normal-case max-w-2xl">
                The glasses.exe backend operates as an offline-first transactional gateway. Direct checkout forms filled by customers decrement the frame stock immediately and record the customer details in your "Orders ledger" tab below.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS STOCK */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-bold tracking-widest text-neutral-500">
                ACTIVE INVENTORY ({products.length})
              </h2>
              <button
                onClick={handleOpenAddProduct}
                className="bg-neutral-900 hover:bg-neutral-950 text-white text-[10px] font-bold tracking-widest uppercase px-5 py-3 transition-colors cursor-pointer flex items-center space-x-2 rounded-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Create Product</span>
              </button>
            </div>

            {/* Product table */}
            <div className="bg-white border border-neutral-100/90 rounded-[28px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-100 text-[10px] font-bold tracking-widest text-neutral-400">
                      <th className="p-4 pl-6">Frame</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Pricing</th>
                      <th className="p-4">Stock density</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 pr-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {products.map((p) => (
                      <tr key={p.id} className="text-xs text-neutral-800 hover:bg-neutral-50/50">
                        {/* Visual & name */}
                        <td className="p-4 pl-6 flex items-center space-x-4">
                          <div className="w-12 h-12 rounded bg-neutral-50 border border-neutral-100 overflow-hidden flex-shrink-0">
                            <img
                              src={p.images?.[0] || "/images/placeholder.jpg"}
                              alt={p.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <span className="font-bold text-neutral-950 block tracking-wide">{p.name}</span>
                            <span className="text-[9px] text-neutral-400 tracking-wider font-mono">
                              ID: {p.id}
                            </span>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="p-4 text-xs font-bold text-neutral-500 tracking-wide">
                          {p.category}
                        </td>

                        {/* Price */}
                        <td className="p-4 font-mono">
                          <div className="flex flex-col">
                            <span className="text-neutral-950 font-bold">{p.salePrice} MAD</span>
                            <span className="text-[10px] text-neutral-300 line-through">
                              {p.originalPrice} MAD
                            </span>
                          </div>
                        </td>

                        {/* Stock */}
                        <td className="p-4 font-mono font-bold text-neutral-700">
                          {p.stock} units
                        </td>

                        {/* Status */}
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                            {p.stock <= 0 ? (
                              <span className="inline-block bg-red-50 text-red-600 font-bold font-mono text-[9px] tracking-wider px-2 py-0.5 rounded">
                                OUT OF STOCK
                              </span>
                            ) : (
                              <span className="inline-block bg-emerald-50 text-emerald-600 font-bold font-mono text-[9px] tracking-wider px-2 py-0.5 rounded">
                                IN STOCK
                              </span>
                            )}

                            {p.isFeatured && (
                              <span className="inline-block bg-amber-50 text-amber-700 border border-amber-200 font-bold font-mono text-[9px] tracking-wider px-2 py-0.5 rounded">
                                FEATURED
                              </span>
                            )}

                            {p.isActive === false ? (
                              <span className="inline-block bg-neutral-100 text-neutral-500 border border-neutral-200 font-bold font-mono text-[9px] tracking-wider px-2 py-0.5 rounded">
                                ARCHIVED
                              </span>
                            ) : (
                              <span className="inline-block bg-blue-50 text-blue-600 border border-blue-100 font-bold font-mono text-[9px] tracking-wider px-2 py-0.5 rounded">
                                VISIBLE
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Action buttons */}
                        <td className="p-4 pr-6 text-right space-x-1">
                          <button
                            onClick={() => handleToggleArchiveProduct(p)}
                            className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors hover:bg-neutral-100 rounded cursor-pointer"
                            title={p.isActive !== false ? "Archive" : "Activate"}
                          >
                            <Archive className="w-4 h-4 stroke-[1.5]" />
                          </button>
                          <button
                            onClick={() => handleOpenEditProduct(p)}
                            className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors hover:bg-neutral-100 rounded cursor-pointer"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4 stroke-[1.5]" />
                          </button>
                          <button
                            onClick={() => handleDuplicateProduct(p.id)}
                            className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors hover:bg-neutral-100 rounded cursor-pointer"
                            title="Duplicate"
                          >
                            <Copy className="w-4 h-4 stroke-[1.5]" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-2 text-neutral-400 hover:text-red-600 transition-colors hover:bg-red-50 rounded cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 stroke-[1.5]" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS LEDGER */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <h2 className="text-sm font-bold tracking-widest text-neutral-500">
              SUBMITTED TRANSACTIONS ({orders.length})
            </h2>

            {orders.length > 0 ? (
              <div className="bg-white border border-neutral-100/90 rounded-[28px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-neutral-50 border-b border-neutral-100 text-[10px] font-bold tracking-widest text-neutral-400">
                        <th className="p-4 pl-6">Order details</th>
                        <th className="p-4">Customer info</th>
                        <th className="p-4">Location</th>
                        <th className="p-4">Frame ordered</th>
                        <th className="p-4">Total</th>
                        <th className="p-4">Handoff channel</th>
                        <th className="p-4">Ledger Status</th>
                        <th className="p-4 pr-6 text-right">Status controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {orders.map((o) => (
                        <tr key={o.id} className="text-xs text-neutral-800 hover:bg-neutral-50/50">
                          {/* Order Id & Date */}
                          <td className="p-4 pl-6">
                            <span className="font-bold text-neutral-950 block">{o.id}</span>
                            <span className="text-[10px] text-neutral-400 font-mono block mt-0.5">
                              {new Date(o.createdAt).toLocaleDateString()}
                            </span>
                          </td>

                          {/* Customer info */}
                          <td className="p-4">
                            <span className="font-bold text-neutral-950 block">{o.customerName}</span>
                            <span className="text-[10px] text-neutral-400 font-mono">{o.phone}</span>
                          </td>

                          {/* Location */}
                          <td className="p-4">
                            <span className="font-bold text-neutral-800 block">{o.city}</span>
                            <span className="text-[10px] text-neutral-400 block truncate max-w-[150px]">
                              {o.address}
                            </span>
                          </td>

                          {/* Product */}
                          <td className="p-4">
                            <span className="font-bold text-neutral-900 block truncate max-w-[150px]">
                              {o.productName}
                            </span>
                            <span className="text-[10px] text-neutral-400 font-mono block">
                              QTY: {o.quantity}
                            </span>
                          </td>

                          {/* Price */}
                          <td className="p-4 font-mono font-bold text-neutral-950">
                            {o.totalPrice} MAD
                          </td>

                          {/* WHATSAPP chosen */}
                          <td className="p-4 font-mono text-[10px] text-neutral-500">
                            {o.selectedWhatsAppNumber}
                          </td>

                          {/* Status */}
                          <td className="p-4">
                            <span
                              className={`inline-block font-mono text-[9px] font-bold tracking-wider px-2.5 py-0.5 rounded ${
                                o.status === "Pending"
                                  ? "bg-amber-50 text-amber-600"
                                  : o.status === "Confirmed"
                                  ? "bg-blue-50 text-blue-600"
                                  : o.status === "Completed"
                                  ? "bg-emerald-50 text-emerald-600"
                                  : "bg-red-50 text-red-600"
                              }`}
                            >
                              {o.status}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="p-4 pr-6 text-right">
                            <select
                              value={o.status}
                              onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                              className="text-[10px] font-bold tracking-widest text-neutral-700 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded px-2.5 py-1.5 outline-none cursor-pointer uppercase"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 bg-neutral-50 border border-neutral-100 rounded-xl">
                <span className="text-xs font-semibold text-neutral-400 tracking-widest">
                  NO TRANSACTIONS RECORDED IN LOGS.
                </span>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Form to Create */}
            <div className="bg-white border border-neutral-100/90 p-8 rounded-[28px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] space-y-6 flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold tracking-widest text-neutral-900 mb-6">
                  ADD NEW CATEGORY NODE
                </h2>

                <form onSubmit={handleAddCategory} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Category Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="E.G., SUNGLASSES"
                      className="w-full px-5 py-4 border border-neutral-200 rounded-full text-xs font-bold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-neutral-900 hover:bg-neutral-950 text-white text-[10px] font-bold tracking-widest uppercase py-4 px-6 transition-colors cursor-pointer rounded-full w-full shadow-md shadow-neutral-900/10"
                  >
                    Save Category Node
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column: List of Categories */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-widest text-neutral-500">
                ACTIVE DECLARED NODES
              </h2>

              <div className="bg-white border border-neutral-100/90 rounded-[28px] overflow-hidden divide-y divide-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
                {categories.map((c) => (
                  <div key={c.id} className="p-5 flex items-center justify-between text-xs hover:bg-neutral-50/40 transition-colors">
                    <span className="font-bold text-neutral-900 tracking-wider uppercase">
                      {c.name}
                    </span>
                    <button
                      onClick={() => handleDeleteCategory(c.id)}
                      className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: BRAND SETTINGS CONFIG */}
        {activeTab === "settings" && (
          <form onSubmit={handleSaveSettings} className="bg-white border border-neutral-100/90 p-8 md:p-12 rounded-[32px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] space-y-8">
            <h2 className="text-sm font-bold tracking-widest text-neutral-900 border-b border-neutral-100 pb-4">
              BRAND CORE SETTINGS
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Store Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  Store Name
                </label>
                <input
                  type="text"
                  required
                  value={setStoreName}
                  onChange={(e) => setSetStoreName(e.target.value)}
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>

              {/* Logo text */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  Navbar Logo Label
                </label>
                <input
                  type="text"
                  required
                  value={setLogo}
                  onChange={(e) => setSetLogo(e.target.value)}
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>

              {/* Whatsapp Desk 1 */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  WhatsApp Concierge Desk 1
                </label>
                <input
                  type="text"
                  required
                  value={setWhatsappNumber1}
                  onChange={(e) => setSetWhatsappNumber1(e.target.value)}
                  placeholder="E.G., 0657537383"
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>

              {/* Whatsapp Desk 2 */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  WhatsApp Concierge Desk 2
                </label>
                <input
                  type="text"
                  required
                  value={setWhatsappNumber2}
                  onChange={(e) => setSetWhatsappNumber2(e.target.value)}
                  placeholder="E.G., 0644434782"
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>

              {/* Instagram */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  Instagram Link
                </label>
                <input
                  type="text"
                  value={setInstagramLink}
                  onChange={(e) => setSetInstagramLink(e.target.value)}
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>

              {/* TikTok */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  TikTok Link
                </label>
                <input
                  type="text"
                  value={setTiktokLink}
                  onChange={(e) => setSetTiktokLink(e.target.value)}
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>

              {/* Facebook */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  Facebook Link
                </label>
                <input
                  type="text"
                  value={setFacebookLink}
                  onChange={(e) => setSetFacebookLink(e.target.value)}
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                  Concierge Contact Email
                </label>
                <input
                  type="email"
                  value={setContactEmail}
                  onChange={(e) => setSetContactEmail(e.target.value)}
                  className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                />
              </div>
            </div>

            {/* Footer Notice */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                Footer Copyright Text
              </label>
              <input
                type="text"
                value={setFooterText}
                onChange={(e) => setSetFooterText(e.target.value)}
                className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50 uppercase"
              />
            </div>

            <button
              type="submit"
              className="bg-neutral-900 hover:bg-neutral-950 text-white text-[10px] font-bold tracking-widest uppercase py-4 px-8 transition-colors cursor-pointer rounded-lg w-full"
            >
              Synchronize System Configurations
            </button>
          </form>
        )}
      </div>

      {/* DETAILED DIALOG: ADD/EDIT PRODUCT MODAL */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[105] flex items-center justify-center p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm"
            />

            {/* Dialog Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white border border-neutral-100 rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[85vh]"
            >
              {/* Header */}
              <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50">
                <h3 className="text-xs font-bold tracking-widest text-neutral-900">
                  {editingProduct ? "EDIT LUXURY SPECIFICATIONS" : "CATALOG NEW EYEWEAR FRAME"}
                </h3>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-1 text-neutral-400 hover:text-neutral-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Body - Scrollable */}
              <form onSubmit={handleSaveProduct} className="p-6 space-y-6 overflow-y-auto flex-1">
                {/* Image Upload Area */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                    Product Image (Dynamic Supabase/Local Node Upload)
                  </label>
                  {formImages.length > 0 ? (
                    <div className="flex flex-wrap gap-3 items-center">
                      {formImages.map((img, i) => (
                        <div key={i} className="relative w-24 h-24 rounded border border-neutral-100 overflow-hidden bg-neutral-50 group">
                          <img src={img} alt="Product file" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setFormImages(formImages.filter((_, idx) => idx !== i))}
                            className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <div className="w-24">
                        <UploadManager
                          token={authToken}
                          onUploadComplete={(url) => {
                            setFormImages([...formImages, url]);
                            // Mandatory criteria: set prices if it's a brand new upload!
                            if (!editingProduct && formImages.length === 0) {
                              setFormOriginalPrice(250);
                              setFormSalePrice(120);
                            }
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <UploadManager
                      token={authToken}
                      onUploadComplete={(url) => {
                        setFormImages([url]);
                        // Mandatory criteria: set prices if it's a brand new upload!
                        if (!editingProduct) {
                          setFormOriginalPrice(250);
                          setFormSalePrice(120);
                        }
                      }}
                    />
                  )}
                </div>

                {/* Name & Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Frame Model Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="E.G., FRAME.07 // KINETIC"
                      className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Category Node
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50 uppercase"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                    Product Studio Description
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="SCULPTED FROM ACETATE WITH ARCHITECTURAL WIRE TEMPLES..."
                    className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50 resize-none"
                  />
                </div>

                {/* Pricing and Stock */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Stock */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Stock density
                    </label>
                    <input
                      type="number"
                      required
                      value={formStock}
                      onChange={(e) => setFormStock(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold font-mono outline-none focus:border-neutral-900 bg-neutral-50/50"
                    />
                  </div>

                  {/* Original Price */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Original Price (MAD)
                    </label>
                    <input
                      type="number"
                      required
                      value={formOriginalPrice}
                      onChange={(e) => setFormOriginalPrice(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold font-mono outline-none focus:border-neutral-900 bg-neutral-50/50"
                    />
                  </div>

                  {/* Sale Price */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Sale Price (MAD)
                    </label>
                    <input
                      type="number"
                      required
                      value={formSalePrice}
                      onChange={(e) => setFormSalePrice(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full px-4 py-4 border border-neutral-200 rounded-lg text-xs font-semibold font-mono outline-none focus:border-neutral-900 bg-neutral-50/50"
                    />
                  </div>

                  {/* Discount Banner display */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Discount percentage
                    </label>
                    <div className="w-full px-4 py-4 border border-neutral-100 bg-neutral-50 text-neutral-900 rounded-lg text-xs font-mono font-bold">
                      {formDiscount}% OFF
                    </div>
                  </div>
                </div>

                {/* Colors Chip Input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                    Available Colors (Press enter or click add)
                  </label>
                  <div className="flex flex-wrap gap-2 p-2 border border-neutral-200 rounded-lg bg-neutral-50/50">
                    {formColors.map((col, idx) => (
                      <span key={idx} className="bg-neutral-900 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full flex items-center space-x-1">
                        <span>{col}</span>
                        <X
                          onClick={() => setFormColors(formColors.filter((_, i) => i !== idx))}
                          className="w-3 h-3 text-neutral-400 hover:text-white cursor-pointer"
                        />
                      </span>
                    ))}
                    <div className="flex items-center flex-1 min-w-[120px]">
                      <input
                        type="text"
                        value={colorInput}
                        onChange={(e) => setColorInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            if (colorInput.trim()) {
                              setFormColors([...formColors, colorInput.trim()]);
                              setColorInput("");
                            }
                          }
                        }}
                        placeholder="ADD COLORWAY..."
                        className="w-full bg-transparent border-none outline-none text-[10px] font-semibold text-neutral-800 placeholder-neutral-300 uppercase tracking-wider"
                      />
                    </div>
                  </div>
                </div>

                {/* Sizes Chip Input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                    Available Sizes (Press enter or click add)
                  </label>
                  <div className="flex flex-wrap gap-2 p-2 border border-neutral-200 rounded-lg bg-neutral-50/50">
                    {formSizes.map((size, idx) => (
                      <span key={idx} className="bg-neutral-900 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full flex items-center space-x-1">
                        <span>{size}</span>
                        <X
                          onClick={() => setFormSizes(formSizes.filter((_, i) => i !== idx))}
                          className="w-3 h-3 text-neutral-400 hover:text-white cursor-pointer"
                        />
                      </span>
                    ))}
                    <div className="flex items-center flex-1 min-w-[120px]">
                      <input
                        type="text"
                        value={sizeInput}
                        onChange={(e) => setSizeInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            if (sizeInput.trim()) {
                              setFormSizes([...formSizes, sizeInput.trim()]);
                              setSizeInput("");
                            }
                          }
                        }}
                        placeholder="ADD FIT SIZE..."
                        className="w-full bg-transparent border-none outline-none text-[10px] font-semibold text-neutral-800 placeholder-neutral-300 uppercase tracking-wider"
                      />
                    </div>
                  </div>
                </div>

                {/* Status Toggles (Active / Featured) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-neutral-100 pt-6">
                  {/* Enabled Toggle */}
                  <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-xl bg-neutral-50/50">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                        CATALOG STATUS
                      </span>
                      <span className="text-[11px] font-bold text-neutral-800">
                        {formIsActive ? "ACTIVE / PUBLICLY VISIBLE" : "DISABLED / ARCHIVED"}
                      </span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formIsActive}
                        onChange={(e) => setFormIsActive(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neutral-900"></div>
                    </label>
                  </div>

                  {/* Featured Toggle */}
                  <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-xl bg-neutral-50/50">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-neutral-400 block font-mono">
                        PROMINENCE LEVEL
                      </span>
                      <span className="text-[11px] font-bold text-neutral-800">
                        {formIsFeatured ? "FEATURED (SHOWN FIRST)" : "STANDARD COMPOSITION"}
                      </span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formIsFeatured}
                        onChange={(e) => setFormIsFeatured(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neutral-900"></div>
                    </label>
                  </div>
                </div>

                {/* Footer submit button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-neutral-900 hover:bg-neutral-950 text-white text-xs font-bold tracking-widest uppercase py-5 transition-colors cursor-pointer rounded-lg"
                  >
                    {editingProduct ? "Update Catalog Frame" : "Register Catalog Frame"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
