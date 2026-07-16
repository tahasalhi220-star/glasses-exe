import React, { useState, useEffect } from "react";
import { Product, Order, Category, Settings } from "./types";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";
import { MessageCircle, Check, X, ShieldCheck, ShoppingBag, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Global user state
  const [user, setUser] = useState<{ email: string; name: string; picture: string; token: string } | null>(() => {
    const saved = localStorage.getItem("glasses_google_user");
    return saved ? JSON.parse(saved) : null;
  });

  // Global collections loaded from API
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<Settings>({
    storeName: "glasses.exe",
    logo: "glasses.exe",
    whatsappNumber1: "0657537383",
    whatsappNumber2: "0644434782",
    instagramLink: "https://instagram.com/glasses.exe",
    tiktokLink: "https://tiktok.com/@glasses.exe",
    facebookLink: "https://facebook.com/glasses.exe",
    contactEmail: "tahasalhi220@gmail.com",
    storeAddress: "",
    footerText: "© 2026 glasses.exe. All rights reserved. Premium eyewear engineered for modern vision.",
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Checkout modal states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStage, setCheckoutStage] = useState<"form" | "concierge">("form");
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [checkoutColor, setCheckoutColor] = useState("");
  const [checkoutSize, setCheckoutSize] = useState("");
  const [checkoutQuantity, setCheckoutQuantity] = useState(1);

  // Customer Form inputs
  const [custName, setCustName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custCity, setCustCity] = useState("");
  const [custAddress, setCustAddress] = useState("");
  const [custNotes, setCustNotes] = useState("");
  const [newOrderId, setNewOrderId] = useState("");

  // Load essential data with resilient automatic retries
  const loadStoreData = async (retries = 3, delayMs = 1000): Promise<void> => {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const savedToken = localStorage.getItem("glasses_admin_token") || "";
        const [pRes, cRes, sRes, oRes] = await Promise.all([
          fetch("/api/products").catch((e) => { throw new Error(`Products fetch failed: ${e.message}`); }),
          fetch("/api/categories").catch((e) => { throw new Error(`Categories fetch failed: ${e.message}`); }),
          fetch("/api/settings").catch((e) => { throw new Error(`Settings fetch failed: ${e.message}`); }),
          fetch("/api/orders", {
            headers: savedToken ? { Authorization: `Bearer ${savedToken}` } : {},
          }).catch(() => null),
        ]);

        if (savedToken && oRes && oRes.status === 401) {
          // Token is invalid / expired, clear it
          localStorage.removeItem("glasses_admin_token");
          localStorage.removeItem("glasses_google_user");
          setUser(null);
          setOrders([]);
          if (window.location.hash === "#/admin/dashboard") {
            window.location.hash = "#/admin";
          }
        }

        if (pRes && pRes.ok) setProducts(await pRes.json());
        if (cRes && cRes.ok) setCategories(await cRes.json());
        if (sRes && sRes.ok) setSettings(await sRes.json());
        if (oRes && oRes.ok) {
          setOrders(await oRes.json());
        } else {
          setOrders([]);
        }
        
        // Success, exit the retry loop
        setLoading(false);
        return;
      } catch (err) {
        console.warn(`Attempt ${attempt} to load store data failed:`, err);
        if (attempt === retries) {
          console.error("Max retries reached. Error loading store data:", err);
          setLoading(false);
        } else {
          // Wait before next attempt
          await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
      }
    }
  };

  useEffect(() => {
    loadStoreData();
  }, []);

  const handleAdminLogin = async (username?: string, password?: string) => {
    if (!username || !password) {
      throw new Error("Username and password are required.");
    }

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Invalid username or password.");
    }

    const { token } = await res.json();
    if (token) {
      const loggedUser = {
        email: "glasses.exemadfk",
        name: "glasses.exe Admin",
        picture: "https://ui-avatars.com/api/?name=Admin&background=09090b&color=fff",
        token: token,
      };

      setUser(loggedUser);
      localStorage.setItem("glasses_google_user", JSON.stringify(loggedUser));
      localStorage.setItem("glasses_admin_token", token);

      setTimeout(() => {
        loadStoreData();
      }, 100);

      window.location.hash = "#/admin/dashboard";
      setActivePage("admin");
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("glasses_google_user");
    localStorage.removeItem("glasses_admin_token");
    setOrders([]);
    window.location.hash = "#/admin";
    setActivePage("admin");
  };

  // Bulletproof SPA Hash Routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const savedToken = localStorage.getItem("glasses_admin_token");

      if (hash === "#/admin/dashboard") {
        if (!savedToken) {
          // Redirect back to login page if token is missing
          window.location.hash = "#/admin";
          setActivePage("admin");
          return;
        }
        setActivePage("admin");
      } else if (hash === "#/admin") {
        setActivePage("admin");
      } else if (hash === "#/shop") {
        setActivePage("shop");
      } else if (hash === "#/about") {
        setActivePage("about");
      } else if (hash === "#/faq") {
        setActivePage("faq");
      } else if (hash === "#/contact") {
        setActivePage("contact");
      } else if (hash.startsWith("#/product/")) {
        const id = hash.replace("#/product/", "");
        setSelectedProductId(id);
        setActivePage("product_details");
      } else {
        setActivePage("home");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (page: string, prodId?: string) => {
    if (page === "home") {
      window.location.hash = "#/";
    } else if (page === "product_details" && prodId) {
      setSelectedProductId(prodId);
      window.location.hash = `#/product/${prodId}`;
    } else {
      window.location.hash = `#/${page}`;
    }
  };

  // Checkout modal launch
  const handleLaunchCheckout = (product: Product, color?: string, size?: string, qty?: number) => {
    setCheckoutProduct(product);
    setCheckoutColor(color || product.colors?.[0] || "Classic Black");
    setCheckoutSize(size || product.sizes?.[0] || "Standard");
    setCheckoutQuantity(qty || 1);
    setCheckoutStage("form");
    setIsCheckoutOpen(true);
  };

  // Submit Order Form and move to Stage 2
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutProduct) return;

    const payload = {
      customerName: custName,
      phone: custPhone,
      city: custCity,
      address: custAddress,
      quantity: checkoutQuantity,
      notes: custNotes,
      productId: checkoutProduct.id,
      productName: checkoutProduct.name,
      totalPrice: checkoutProduct.salePrice * checkoutQuantity,
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const orderResult = await response.json();
        setNewOrderId(orderResult.id);
        setCheckoutStage("concierge");
        loadStoreData(); // update stock and lists
      } else {
        alert("Failed to catalog order details on backend. Please retry.");
      }
    } catch (err) {
      console.error(err);
      alert("Database connectivity error.");
    }
  };

  // Stage 3: Choose WhatsApp agent and open link
  const handleSelectConciergeAndComplete = (agentNum: string) => {
    if (!checkoutProduct) return;

    // Save selected WhatsApp agent number to the order on server
    fetch(`/api/orders/${newOrderId}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer glasses_token_2026",
      },
      body: JSON.stringify({ status: "Confirmed", selectedWhatsAppNumber: agentNum }),
    }).catch(console.error);

    // Compile beautiful e-commerce receipt template for WhatsApp
    const message = `Hello glasses.exe concierge Desk, I have submitted a premium eyewear order!

*ORDER SPECIFICATIONS:*
• Frame model: ${checkoutProduct.name}
• Colorway: ${checkoutColor}
• Fit: ${checkoutSize}
• Qty: ${checkoutQuantity}
• Total Price: ${checkoutProduct.salePrice * checkoutQuantity} MAD

*CUSTOMER PORTRAIT:*
• Name: ${custName}
• Phone: ${custPhone}
• City: ${custCity}
• Address: ${custAddress}
${custNotes ? `• Notes: ${custNotes}` : ""}

Please confirm my direct home delivery. Thank you!`;

    const cleanedNum = agentNum.replace(/\D/g, "");
    // maroc default country dial
    const whatsappLink = `https://wa.me/212${cleanedNum.substring(1)}?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank");

    // Clear form and modal states
    setIsCheckoutOpen(false);
    setCustName("");
    setCustPhone("");
    setCustCity("");
    setCustAddress("");
    setCustNotes("");
  };

  // Find selected product for detail page
  const selectedProduct = products.find((p) => p.id === selectedProductId);

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between selection:bg-neutral-900 selection:text-white">
      {/* Header (Exclude on Admin dashboard login screen to maximize security view) */}
      <Header
        activePage={activePage}
        setActivePage={(p) => navigateTo(p)}
        products={products}
        settings={settings}
        onProductClick={(id) => navigateTo("product_details", id)}
        user={user}
        onLogin={() => {}}
        onLogout={handleLogout}
      />

      {/* Main Pages router */}
      <main className="flex-grow">
        {loading ? (
          <div className="min-h-[80vh] flex items-center justify-center font-mono text-[10px] tracking-widest text-neutral-400 uppercase">
            Synchronizing brand database...
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activePage === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Home
                  products={products}
                  setActivePage={(p) => navigateTo(p)}
                  onProductClick={(id) => navigateTo("product_details", id)}
                  onBuyNowClick={(prod) => handleLaunchCheckout(prod)}
                />
              </motion.div>
            )}

            {activePage === "shop" && (
              <motion.div
                key="shop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Shop
                  products={products}
                  categories={categories}
                  onProductClick={(id) => navigateTo("product_details", id)}
                  onBuyNowClick={(prod) => handleLaunchCheckout(prod)}
                />
              </motion.div>
            )}

            {activePage === "product_details" && selectedProduct && (
              <motion.div
                key="details"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProductDetails
                  product={selectedProduct}
                  allProducts={products}
                  onBack={() => navigateTo("shop")}
                  onBuyNowClick={(p, col, sz, qty) => handleLaunchCheckout(p, col, sz, qty)}
                  onProductClick={(id) => navigateTo("product_details", id)}
                />
              </motion.div>
            )}

            {activePage === "about" && (
              <motion.div
                key="about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <About />
              </motion.div>
            )}

            {activePage === "faq" && (
              <motion.div
                key="faq"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <FAQ />
              </motion.div>
            )}

            {activePage === "contact" && (
              <motion.div
                key="contact"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Contact settings={settings} />
              </motion.div>
            )}

            {activePage === "admin" && (
              <motion.div
                key="admin"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <AdminDashboard
                  products={products}
                  orders={orders}
                  categories={categories}
                  settings={settings}
                  onRefreshData={loadStoreData}
                  user={user}
                  onLogin={handleAdminLogin}
                  onLogout={handleLogout}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      {/* Footer */}
      {activePage !== "admin" && (
        <Footer settings={settings} setActivePage={(p) => navigateTo(p)} />
      )}

      {/* Floating support assistant */}
      {activePage !== "admin" && (
        <FloatingWhatsApp settings={settings} />
      )}

      {/* DIRECT WHATSAPP CHECKOUT DIALOG MODAL */}
      <AnimatePresence>
        {isCheckoutOpen && checkoutProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm"
            />

            {/* Modal box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white border border-neutral-100 rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col uppercase font-sans"
            >
              {/* Header */}
              <div className="p-6 border-b border-neutral-100 bg-neutral-50 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <ShoppingBag className="w-5 h-5 text-neutral-800 stroke-[1.5]" />
                  <h3 className="text-xs font-bold tracking-widest text-neutral-900">
                    DIRECT CHECKOUT VERIFICATION
                  </h3>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="p-1 text-neutral-400 hover:text-neutral-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Indicator */}
              <div className="bg-neutral-100 h-1 w-full relative">
                <div
                  className="bg-neutral-900 h-full absolute left-0 transition-all duration-500"
                  style={{ width: checkoutStage === "form" ? "50%" : "100%" }}
                />
              </div>

              {/* STAGE 1: ORDER INFORMATION FORM */}
              {checkoutStage === "form" && (
                <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
                  {/* Summary Header */}
                  <div className="p-4 bg-neutral-50 border border-neutral-100 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[9px] tracking-widest text-neutral-400 font-mono block">
                        FRAME SELECTED
                      </span>
                      <span className="text-xs font-bold text-neutral-900">{checkoutProduct.name}</span>
                      <span className="text-[10px] text-neutral-400 block font-mono mt-0.5">
                        {checkoutColor} // {checkoutSize} // QTY: {checkoutQuantity}
                      </span>
                    </div>
                    <span className="text-sm font-bold font-mono text-neutral-900">
                      {checkoutProduct.salePrice * checkoutQuantity} MAD
                    </span>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        placeholder="E.G., SOFIA BENNANI"
                        className="w-full px-4 py-3.5 border border-neutral-200 rounded-lg text-xs font-semibold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        required
                        value={custPhone}
                        onChange={(e) => setCustPhone(e.target.value)}
                        placeholder="E.G., 0657537383"
                        className="w-full px-4 py-3.5 border border-neutral-200 rounded-lg text-xs font-semibold outline-none focus:border-neutral-900 bg-neutral-50/50"
                      />
                    </div>

                    {/* City & Address */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          value={custCity}
                          onChange={(e) => setCustCity(e.target.value)}
                          placeholder="E.G., RABAT"
                          className="w-full px-4 py-3.5 border border-neutral-200 rounded-lg text-xs font-semibold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                          Address
                        </label>
                        <input
                          type="text"
                          required
                          value={custAddress}
                          onChange={(e) => setCustAddress(e.target.value)}
                          placeholder="E.G., AVENUE DE L'ANNAKHIL"
                          className="w-full px-4 py-3.5 border border-neutral-200 rounded-lg text-xs font-semibold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                        Order Notes (Optional)
                      </label>
                      <input
                        type="text"
                        value={custNotes}
                        onChange={(e) => setCustNotes(e.target.value)}
                        placeholder="E.G., PLEASE SHIP AFTER 5:00 PM"
                        className="w-full px-4 py-3.5 border border-neutral-200 rounded-lg text-xs font-semibold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50"
                      />
                    </div>
                  </div>

                  {/* Submit to move to concierge */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full bg-neutral-900 hover:bg-neutral-950 text-white text-[10px] font-bold tracking-widest uppercase py-4.5 transition-colors cursor-pointer rounded-lg"
                    >
                      Submit Details & Choose Concierge Desk
                    </button>
                  </div>
                </form>
              )}

              {/* STAGE 2: SUCCESS CHECKMARK & CHOOSE WHATSAPP CONCIERGE DESK */}
              {checkoutStage === "concierge" && (
                <div className="p-8 space-y-6 text-center">
                  {/* Animation Success element */}
                  <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 mx-auto text-emerald-600">
                    <Check className="w-6 h-6 stroke-[2.5]" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] tracking-widest font-bold text-emerald-600 block">
                      RECEIPT COMPILATION COMPLETED
                    </span>
                    <h4 className="text-sm font-bold tracking-wider text-neutral-900">
                      CHOOSE AN ACTIVE CONCIERGE DESK
                    </h4>
                    <p className="text-[10px] text-neutral-400 leading-relaxed normal-case max-w-xs mx-auto">
                      Clicking an executive concierge below will open WhatsApp instantly with your pre-compiled order details ready to send.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 max-w-sm mx-auto">
                    {/* Concierge desk 1 */}
                    <button
                      onClick={() => handleSelectConciergeAndComplete(settings.whatsappNumber1 || "0657537383")}
                      className="flex items-center justify-between p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-100 transition-all duration-300 group cursor-pointer"
                    >
                      <div className="flex items-center space-x-3.5 text-left">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-neutral-950 text-white text-xs font-bold tracking-widest flex items-center justify-center">
                            01
                          </div>
                          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-neutral-800">
                            Desk 01: {settings.whatsappNumber1 || "0657537383"}
                          </span>
                          <span className="text-[9px] text-neutral-400 tracking-wider">RESPONSE: INSTANT</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    {/* Concierge desk 2 */}
                    <button
                      onClick={() => handleSelectConciergeAndComplete(settings.whatsappNumber2 || "0644434782")}
                      className="flex items-center justify-between p-4 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-100 transition-all duration-300 group cursor-pointer"
                    >
                      <div className="flex items-center space-x-3.5 text-left">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-neutral-950 text-white text-xs font-bold tracking-widest flex items-center justify-center">
                            02
                          </div>
                          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-neutral-800">
                            Desk 02: {settings.whatsappNumber2 || "0644434782"}
                          </span>
                          <span className="text-[9px] text-neutral-400 tracking-wider">RESPONSE: INSTANT</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[9px] tracking-widest text-neutral-400 font-mono pt-4 border-t border-neutral-50 uppercase">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>CASH ON DELIVERY SYSTEM ACTIVED</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
