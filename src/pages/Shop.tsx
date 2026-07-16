import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Flame, Eye, RefreshCw, X } from "lucide-react";
import { Product, Category } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ShopProps {
  products: Product[];
  categories: Category[];
  onProductClick: (id: string) => void;
  onBuyNowClick: (product: Product) => void;
}

type SortOption = "newest" | "price-asc" | "price-desc" | "popularity" | "availability";

export default function Shop({ products, categories, onProductClick, onBuyNowClick }: ShopProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [showFilters, setShowFilters] = useState(false);

  // Quick View Modal States
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  const handleOpenQuickView = (p: Product) => {
    setQuickViewProduct(p);
    setActiveImgIdx(0);
    setSelectedColor(p.colors?.[0] || "");
    setSelectedSize(p.sizes?.[0] || "");
  };

  // Filter and sort products dynamically from the database
  const filteredAndSortedProducts = useMemo(() => {
    // 1. Every active product must automatically appear in the Shop page. (Filter out archived ones)
    let result = products.filter((p) => p.isActive !== false);

    // 2. Filter by category
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 3. Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // 4. Sort by secondary criteria
    switch (sortBy) {
      case "newest":
        result.sort((a, b) => new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime());
        break;
      case "price-asc":
        result.sort((a, b) => a.salePrice - b.salePrice);
        break;
      case "price-desc":
        result.sort((a, b) => b.salePrice - a.salePrice);
        break;
      case "popularity":
        result.sort((a, b) => b.stock - a.stock);
        break;
      case "availability":
        result.sort((a, b) => (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0));
        break;
    }

    // 5. Featured products appear first. (Stable float to top)
    result.sort((a, b) => {
      const aFeat = a.isFeatured ? 1 : 0;
      const bFeat = b.isFeatured ? 1 : 0;
      return bFeat - aFeat; // 1 before 0
    });

    return result;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("newest");
  };

  const hasAnyActiveProducts = useMemo(() => {
    return products.some(p => p.isActive !== false);
  }, [products]);

  return (
    <div className="bg-neutral-50/40 min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto font-sans">
        {/* Header and description as a mini Bento intro */}
        <div className="space-y-4 mb-12 animate-fade-in">
          <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 uppercase font-mono block">
            GLASSES.EXE ARCHIVE
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 uppercase">
            SHOP THE COLLECTION
          </h1>
          <p className="text-xs text-neutral-500 uppercase tracking-wider leading-relaxed max-w-xl normal-case">
            Browse our complete range of handmade acetate eyewear, luxury polarized sunglasses, and blue light digital lenses. Filtering engineered for vision.
          </p>
        </div>

        {/* Control bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-100/80 pb-8 mb-12">
          {/* Search Input */}
          <div className="relative w-full md:max-w-md border border-neutral-200 focus-within:border-neutral-900 rounded-full bg-white px-5 py-3.5 flex items-center transition-colors shadow-sm">
            <Search className="w-4 h-4 text-neutral-400 stroke-[1.5] mr-3" />
            <input
              type="text"
              placeholder="SEARCH BY FRAME OR CATEGORY..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-[10px] font-bold tracking-widest text-neutral-900 placeholder-neutral-300 uppercase"
            />
          </div>

          {/* Action Toggles */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Sorting Select */}
            <div className="flex items-center space-x-2 border border-neutral-200 rounded-full px-5 py-3 bg-white shadow-sm">
              <span className="text-[9px] font-bold tracking-widest text-neutral-400 uppercase font-mono">
                SORT:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-[10px] font-bold text-neutral-800 bg-transparent outline-none border-none cursor-pointer uppercase tracking-wider"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="popularity">Popularity</option>
                <option value="availability">Availability</option>
              </select>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 border border-neutral-200 rounded-full px-6 py-3 bg-white hover:border-neutral-400 hover:bg-neutral-50 transition-colors cursor-pointer text-[10px] font-bold tracking-widest uppercase text-neutral-800 shadow-sm"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Categories</span>
            </button>
          </div>
        </div>

        {/* Categories Horizontal Drawer */}
        <AnimatePresence>
          {(showFilters || true) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="flex flex-wrap gap-2 pb-4 border-b border-neutral-100/60">
                <button
                  onClick={() => setSelectedCategory("All")}
                  className={`px-5 py-2.5 rounded-full text-[9px] font-bold tracking-widest uppercase border transition-all cursor-pointer ${
                    selectedCategory === "All"
                      ? "bg-neutral-900 text-white border-neutral-900 shadow-md shadow-neutral-900/10"
                      : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  ALL ARCHIVE
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-5 py-2.5 rounded-full text-[9px] font-bold tracking-widest uppercase border transition-all cursor-pointer ${
                      selectedCategory.toLowerCase() === cat.name.toLowerCase()
                        ? "bg-neutral-900 text-white border-neutral-900 shadow-md shadow-neutral-900/10"
                        : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main product display - Styled as modular Bento cells */}
        {filteredAndSortedProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredAndSortedProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4 }}
                  key={product.id}
                  className={`bg-white border rounded-[28px] overflow-hidden p-4 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:border-neutral-300 transition-all duration-500 flex flex-col justify-between group relative ${
                    product.isFeatured ? "border-amber-200/60 ring-1 ring-amber-100/50" : "border-neutral-100/90"
                  }`}
                >
                  <div className="flex-1">
                    {/* Visual Area */}
                    <div className="relative aspect-square bg-neutral-50 border border-neutral-100/80 rounded-[20px] overflow-hidden flex items-center justify-center p-4">
                      <img
                        src={product.images?.[0] || "/images/placeholder.jpg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out rounded-[14px]"
                        referrerPolicy="no-referrer"
                      />

                      {/* Hot discount tag or Featured Tag */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                        {product.isFeatured && (
                          <span className="bg-amber-500 text-white font-mono text-[8px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase shadow-sm">
                            FEATURED
                          </span>
                        )}
                        {product.discount > 0 && (
                          <span className="bg-neutral-900 text-white font-mono text-[8px] font-bold tracking-widest px-2.5 py-1 flex items-center rounded-full uppercase shadow-sm">
                            <Flame className="w-2.5 h-2.5 text-amber-400 fill-amber-400 stroke-[1.5] mr-1" />
                            <span>{product.discount}% OFF</span>
                          </span>
                        )}
                      </div>

                      {/* Out of stock cover */}
                      {product.stock <= 0 && (
                        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] flex items-center justify-center rounded-[20px] z-20 animate-fade-in">
                          <span className="bg-red-500 text-white font-black text-[9px] tracking-widest uppercase px-4 py-2 rounded-full">
                            Out Of Stock
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="mt-5 px-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          onClick={() => handleOpenQuickView(product)}
                          className="text-xs font-bold tracking-wider text-neutral-900 uppercase hover:text-neutral-500 transition-colors cursor-pointer truncate flex-1"
                        >
                          {product.name}
                        </h3>
                        <div className="flex items-center space-x-1.5 font-mono text-[11px] flex-shrink-0">
                          <span className="text-neutral-300 line-through">
                            {product.originalPrice} DH
                          </span>
                          <span className="text-neutral-950 font-bold">
                            {product.salePrice} DH
                          </span>
                        </div>
                      </div>
                      <p className="text-[10px] text-neutral-400 leading-relaxed uppercase truncate normal-case">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 px-1">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleOpenQuickView(product)}
                        className="border border-neutral-200 hover:border-neutral-950 hover:bg-neutral-50 text-[9px] font-bold tracking-widest uppercase py-3 rounded-full transition-all cursor-pointer text-center flex items-center justify-center space-x-1"
                      >
                        <Eye className="w-3 h-3 text-neutral-400" />
                        <span>Quick View</span>
                      </button>
                      <button
                        disabled={product.stock <= 0}
                        onClick={() => onBuyNowClick(product)}
                        className="bg-neutral-900 hover:bg-neutral-950 text-white text-[9px] font-bold tracking-widest uppercase py-3 rounded-full transition-all cursor-pointer disabled:bg-neutral-100 disabled:text-neutral-300 disabled:cursor-not-allowed text-center"
                      >
                        Buy via WhatsApp
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Empty States */}
        {!hasAnyActiveProducts ? (
          <div className="text-center py-24 bg-white rounded-[32px] border border-neutral-100 mt-8 space-y-4 shadow-sm max-w-2xl mx-auto">
            <p className="text-sm font-bold text-neutral-900 tracking-widest uppercase">
              No products yet. Add products from the Admin Dashboard.
            </p>
            <p className="text-[10px] text-neutral-400 font-mono tracking-wider">
              ACCESS PORTAL : WINDOW.LOCATION.HASH = "#/admin"
            </p>
          </div>
        ) : filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[32px] border border-neutral-100 mt-8 space-y-4 shadow-sm max-w-2xl mx-auto">
            <p className="text-xs font-bold text-neutral-400 tracking-widest uppercase">
              No items found matching the current configuration.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-3.5 bg-neutral-900 text-white text-[10px] font-bold tracking-widest uppercase rounded-full hover:bg-neutral-950 transition-colors cursor-pointer inline-flex items-center space-x-2"
            >
              <RefreshCw className="w-3.5 h-3.5 stroke-[2]" />
              <span>Reset Shop Filters</span>
            </button>
          </div>
        ) : null}
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative bg-white w-full max-w-4xl rounded-[32px] overflow-hidden shadow-2xl border border-neutral-100 flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh] z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-6 right-6 p-2 bg-neutral-50 hover:bg-neutral-100 text-neutral-800 rounded-full cursor-pointer z-20 border border-neutral-200/50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Column: Image Gallery */}
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between border-r border-neutral-50 bg-neutral-50/50">
                <div className="relative aspect-square w-full rounded-2xl border border-neutral-100 overflow-hidden bg-neutral-50 flex items-center justify-center p-4">
                  <motion.img
                    key={activeImgIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    src={quickViewProduct.images?.[activeImgIdx] || "/images/placeholder.jpg"}
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />

                  {quickViewProduct.isFeatured && (
                    <span className="absolute top-4 left-4 bg-amber-500 text-white font-mono text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase z-10">
                      Featured
                    </span>
                  )}
                </div>

                {/* Gallery thumbnails */}
                {quickViewProduct.images && quickViewProduct.images.length > 1 && (
                  <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1">
                    {quickViewProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImgIdx(idx)}
                        className={`w-14 h-14 rounded-lg border overflow-hidden flex-shrink-0 cursor-pointer transition-all ${
                          activeImgIdx === idx
                            ? "border-neutral-900 ring-1 ring-neutral-900"
                            : "border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Spec / Details */}
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-6">
                  {/* Category & Title */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold tracking-[0.2em] text-neutral-400 font-mono uppercase block">
                      {quickViewProduct.category}
                    </span>
                    <h2 className="text-xl font-extrabold tracking-tight text-neutral-900 uppercase">
                      {quickViewProduct.name}
                    </h2>
                  </div>

                  {/* Pricing row */}
                  <div className="flex items-baseline space-x-3 font-mono">
                    <span className="text-lg font-bold text-neutral-950">{quickViewProduct.salePrice} DH</span>
                    <span className="text-xs text-neutral-300 line-through">{quickViewProduct.originalPrice} DH</span>
                    {quickViewProduct.discount > 0 && (
                      <span className="text-xs text-emerald-600 font-sans font-bold uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded ml-auto">
                        Save {quickViewProduct.discount}%
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-neutral-500 uppercase tracking-wide leading-relaxed normal-case">
                    {quickViewProduct.description}
                  </p>

                  {/* Interactive Options: Colors */}
                  {quickViewProduct.colors && quickViewProduct.colors.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold tracking-widest text-neutral-400 font-mono uppercase block">
                        Select Color Composition
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {quickViewProduct.colors.map((color, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedColor(color)}
                            className={`px-4 py-2 border rounded-full text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                              selectedColor === color
                                ? "bg-neutral-900 text-white border-neutral-900"
                                : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400"
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Interactive Options: Sizes */}
                  {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold tracking-widest text-neutral-400 font-mono uppercase block">
                        Select Frame Fit / Size
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {quickViewProduct.sizes.map((size, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedSize(size)}
                            className={`px-4 py-2 border rounded-full text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                              selectedSize === size
                                ? "bg-neutral-900 text-white border-neutral-900"
                                : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit actions */}
                <div className="pt-8 border-t border-neutral-50 mt-8 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold tracking-wider text-neutral-400 uppercase">
                    <span>Availability Status</span>
                    {quickViewProduct.stock > 0 ? (
                      <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        {quickViewProduct.stock} Units Available
                      </span>
                    ) : (
                      <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded">Out of Stock</span>
                    )}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => {
                        setQuickViewProduct(null);
                        onProductClick(quickViewProduct.id);
                      }}
                      className="flex-1 border border-neutral-300 hover:border-neutral-900 hover:bg-neutral-50 text-[10px] font-bold tracking-widest uppercase py-4 rounded-xl transition-all cursor-pointer text-center"
                    >
                      Specifications
                    </button>
                    <button
                      disabled={quickViewProduct.stock <= 0}
                      onClick={() => {
                        const finalProduct = {
                          ...quickViewProduct,
                          colors: selectedColor ? [selectedColor] : quickViewProduct.colors,
                          sizes: selectedSize ? [selectedSize] : quickViewProduct.sizes,
                        };
                        setQuickViewProduct(null);
                        onBuyNowClick(finalProduct);
                      }}
                      className="flex-1 bg-neutral-900 hover:bg-neutral-950 text-white text-[10px] font-bold tracking-widest uppercase py-4 rounded-xl transition-all cursor-pointer disabled:bg-neutral-100 disabled:text-neutral-300 disabled:cursor-not-allowed text-center"
                    >
                      Buy via WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
