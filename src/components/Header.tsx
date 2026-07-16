import React, { useState, useEffect, useRef } from "react";
import { Search, Menu, X, ArrowRight } from "lucide-react";
import { Product, Settings } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
  products: Product[];
  settings: Settings;
  onProductClick: (id: string) => void;
  user: { email: string; name: string; picture: string; token: string } | null;
  onLogin: () => void;
  onLogout: () => void;
}

export default function Header({
  activePage,
  setActivePage,
  products,
  settings,
  onProductClick,
  user,
  onLogin,
  onLogout,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Handle live search results
  const filteredProducts = searchQuery
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Shop", id: "shop" },
    { label: "About", id: "about" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-neutral-100 py-4"
            : "bg-white/40 backdrop-blur-[2px] border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => {
              setActivePage("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center space-x-2 text-xl font-bold tracking-widest text-neutral-900 focus:outline-none cursor-pointer"
          >
            <span>{settings.logo || "glasses.exe"}</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`relative py-1 text-xs font-medium tracking-widest uppercase transition-colors duration-300 focus:outline-none cursor-pointer ${
                  activePage === item.id
                    ? "text-neutral-900 font-semibold"
                    : "text-neutral-500 hover:text-neutral-950"
                }`}
              >
                {item.label}
                {activePage === item.id && (
                  <motion.span
                    layoutId="header-active-dot"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neutral-950"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center space-x-6">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-neutral-700 hover:text-neutral-950 transition-colors p-1 cursor-pointer focus:outline-none"
              aria-label="Search Catalog"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Authentication Navigation Items */}
            {user ? (
              <div className="relative group hidden md:block">
                <button className="flex items-center space-x-2 focus:outline-none cursor-pointer">
                  <img
                    src={user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=09090b&color=fff`}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-neutral-100 object-cover shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-800">
                    {user.name.split(" ")[0]}
                  </span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white border border-neutral-100 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="px-4 py-2 border-b border-neutral-50">
                    <p className="text-[10px] font-bold text-neutral-900 truncate uppercase">{user.name}</p>
                    <p className="text-[8px] font-mono text-neutral-400 truncate mt-0.5">{user.email}</p>
                  </div>
                  {(user.email.toLowerCase() === "tahasalhi220@gmail.com" || user.email.toLowerCase() === "glasses.exemadfk") && (
                    <button
                      onClick={() => {
                        setActivePage("admin");
                        window.location.hash = "#/admin";
                      }}
                      className="w-full text-left px-4 py-2 text-[9px] font-bold tracking-widest text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 uppercase cursor-pointer"
                    >
                      Admin Console
                    </button>
                  )}
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 text-[9px] font-bold tracking-widest text-red-500 hover:text-red-700 hover:bg-neutral-50 uppercase cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : null}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-neutral-700 hover:text-neutral-950 transition-colors p-1 cursor-pointer focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Live Search overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-[100] overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-neutral-950/20 backdrop-blur-sm"
            />

            {/* Search Panel */}
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute top-0 left-0 w-full bg-white border-b border-neutral-100 shadow-2xl z-10"
            >
              <div className="max-w-4xl mx-auto px-6 py-8 md:py-12">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                  <div className="flex items-center space-x-4 flex-1">
                    <Search className="w-6 h-6 text-neutral-400 stroke-[1.5]" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="SEARCH COLLECTION..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent text-lg md:text-xl font-medium tracking-wider text-neutral-900 outline-none border-none placeholder-neutral-300 uppercase"
                    />
                  </div>
                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors focus:outline-none cursor-pointer"
                  >
                    <X className="w-6 h-6 stroke-[1.5]" />
                  </button>
                </div>

                {/* Results Area */}
                <div className="mt-8 max-h-[60vh] overflow-y-auto pr-2">
                  {searchQuery ? (
                    filteredProducts.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredProducts.map((p) => (
                          <div
                            key={p.id}
                            onClick={() => {
                              onProductClick(p.id);
                              setIsSearchOpen(false);
                              setSearchQuery("");
                            }}
                            className="flex items-center space-x-4 p-3 hover:bg-neutral-50 rounded-lg cursor-pointer transition-colors group"
                          >
                            <div className="w-16 h-16 bg-neutral-50 rounded overflow-hidden flex-shrink-0 border border-neutral-100">
                              <img
                                src={p.images?.[0] || "/images/placeholder.jpg"}
                                alt={p.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold tracking-wider text-neutral-900 truncate">
                                {p.name}
                              </h4>
                              <p className="text-xs text-neutral-400 truncate mt-0.5">
                                {p.description}
                              </p>
                              <div className="flex items-center space-x-2 mt-1">
                                <span className="text-xs font-bold text-neutral-950 font-mono">
                                  {p.salePrice} MAD
                                </span>
                                <span className="text-[10px] text-red-500 bg-red-50 px-1.5 py-0.5 rounded font-medium">
                                  {p.discount}% OFF
                                </span>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-neutral-300 group-hover:translate-x-1 transition-transform stroke-[1.5]" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-neutral-400 text-sm tracking-widest uppercase">
                        No frames match your query.
                      </div>
                    )
                  ) : (
                    <div>
                      <h5 className="text-xs font-bold tracking-widest text-neutral-400 uppercase mb-4">
                        Suggested Searches
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {["Obsidian", "Titanium", "Sunglasses", "Blue Light"].map((term) => (
                          <button
                            key={term}
                            onClick={() => setSearchQuery(term)}
                            className="px-4 py-2 bg-neutral-50 hover:bg-neutral-100 rounded-full text-xs font-medium text-neutral-700 transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 overflow-hidden md:hidden"
          >
            <div className="flex flex-col space-y-6 h-full justify-between pb-12">
              <div className="flex flex-col space-y-6">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActivePage(item.id);
                      setIsMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`text-2xl font-semibold tracking-widest uppercase text-left py-2 border-b border-neutral-100 ${
                      activePage === item.id ? "text-neutral-950 font-bold" : "text-neutral-400"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}

                {/* Mobile Admin Link if logged in */}
                {user && (user.email.toLowerCase() === "tahasalhi220@gmail.com" || user.email.toLowerCase() === "glasses.exemadfk") && (
                  <button
                    onClick={() => {
                      setActivePage("admin");
                      setIsMobileMenuOpen(false);
                      window.location.hash = "#/admin";
                    }}
                    className={`text-2xl font-semibold tracking-widest uppercase text-left py-2 border-b border-neutral-100 text-amber-600`}
                  >
                    Admin Panel
                  </button>
                )}
              </div>

              {/* Mobile Menu Footer */}
              <div className="border-t border-neutral-100 pt-8 flex flex-col space-y-4">
                {user ? (
                  <div className="flex items-center justify-between bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                    <div className="flex items-center space-x-3 min-w-0">
                      <img
                        src={user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=09090b&color=fff`}
                        alt={user.name}
                        className="w-10 h-10 rounded-full border border-neutral-200 object-cover flex-shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-neutral-900 uppercase tracking-wider truncate">{user.name}</span>
                        <span className="block text-[9px] font-mono text-neutral-400 truncate">{user.email}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="text-[9px] font-bold tracking-widest text-red-500 uppercase px-3 py-1.5 border border-red-200 hover:bg-red-50 rounded-lg flex-shrink-0"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : null}

                {settings.whatsappNumber1 && (
                  <a
                    href={`https://wa.me/212${settings.whatsappNumber1.substring(1)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-neutral-500 tracking-wider hover:text-neutral-900 transition-colors"
                  >
                    CONCIERGE 1: {settings.whatsappNumber1}
                  </a>
                )}
                {settings.contactEmail && (
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="text-xs font-mono text-neutral-400"
                  >
                    {settings.contactEmail}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
