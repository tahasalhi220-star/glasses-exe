import React, { useState, useMemo } from "react";
import { ArrowLeft, Minus, Plus, Flame, Shield, HelpCircle, Sparkles, AlertCircle } from "lucide-react";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ProductDetailsProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onBuyNowClick: (product: Product, selectedColor: string, selectedSize: string, quantity: number) => void;
  onProductClick: (id: string) => void;
}

export default function ProductDetails({
  product,
  allProducts,
  onBack,
  onBuyNowClick,
  onProductClick,
}: ProductDetailsProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "Classic Black");
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "Standard");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"spec" | "shipping" | "lens">("spec");
  
  // Mouse zoom state
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(1.5)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transform: "scale(1)",
    });
  };

  // Get related products (same category or others, excluding current)
  const relatedProducts = useMemo(() => {
    return allProducts
      .filter((p) => p.id !== product.id)
      .slice(0, 4);
  }, [allProducts, product]);

  const images = useMemo(() => {
    return product.images && product.images.length > 0
      ? product.images
      : ["/images/placeholder.jpg"];
  }, [product]);

  return (
    <div className="bg-neutral-50/40 min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto font-sans">
        {/* Back link */}
        <button
          onClick={onBack}
          className="group flex items-center space-x-2 text-xs font-bold tracking-widest text-neutral-500 hover:text-neutral-900 transition-colors uppercase mb-10 cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to archive</span>
        </button>

        {/* Main product block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Gallery Column as Bento Card */}
          <div className="lg:col-span-7 bg-white border border-neutral-100/90 rounded-[32px] p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.01)] space-y-6">
            {/* Main Visual Frame with Zoom capability */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-square rounded-[24px] bg-neutral-50 border border-neutral-100 overflow-hidden flex items-center justify-center cursor-zoom-in"
            >
              <img
                src={images[activeImageIdx]}
                alt={product.name}
                style={zoomStyle}
                className="w-full h-full object-cover transition-transform duration-100 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Discount Badge */}
              <span className="absolute top-4 left-4 bg-neutral-950 text-white font-mono text-[9px] font-bold tracking-widest px-3 py-1.5 flex items-center rounded-full uppercase z-10 shadow-lg">
                <Flame className="w-3.5 h-3.5 text-red-500 fill-red-500 stroke-[1.5] mr-1" />
                <span>{product.discount}% OFF</span>
              </span>

              {/* Out of Stock banner */}
              {product.stock <= 0 && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] flex items-center justify-center z-20">
                  <span className="bg-red-500 text-white font-bold text-xs tracking-widest uppercase px-6 py-3 shadow-lg rounded-full">
                    Out Of Stock
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnails list */}
            {images.length > 1 && (
              <div className="flex gap-2.5">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 h-20 rounded-xl border overflow-hidden bg-neutral-50 transition-all cursor-pointer ${
                      activeImageIdx === idx ? "border-neutral-900 scale-95 ring-2 ring-neutral-900/10" : "border-neutral-100 hover:border-neutral-300"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Copy & Selection Column as Bento Card */}
          <div className="lg:col-span-5 bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.01)] space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 uppercase font-mono block">
                {product.category} COLLECTION
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 uppercase">
                {product.name}
              </h1>

              {/* Pricing block */}
              <div className="flex items-center space-x-3.5 font-mono">
                <span className="text-sm text-neutral-300 line-through">
                  {product.originalPrice} MAD
                </span>
                <span className="text-xl text-neutral-900 font-bold">
                  {product.salePrice} MAD
                </span>
              </div>
            </div>

            <p className="text-[11px] text-neutral-400 leading-relaxed uppercase border-t border-b border-neutral-100/80 py-6 normal-case">
              {product.description}
            </p>

            {/* Product state parameters (colors & sizes) */}
            <div className="space-y-6">
              {/* Colors */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-3">
                  <span className="text-[9px] font-bold tracking-widest text-neutral-400 uppercase font-mono block">
                    Colorway: {selectedColor}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 border rounded-full text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                          selectedColor === color
                            ? "bg-neutral-900 text-white border-neutral-900 shadow-md shadow-neutral-900/10"
                            : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-3">
                  <span className="text-[9px] font-bold tracking-widest text-neutral-400 uppercase font-mono block">
                    Frame Fit: {selectedSize}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border rounded-full text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer ${
                          selectedSize === size
                            ? "bg-neutral-900 text-white border-neutral-900 shadow-md shadow-neutral-900/10"
                            : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="space-y-3">
                <span className="text-[9px] font-bold tracking-widest text-neutral-400 uppercase font-mono block">
                  Quantity
                </span>
                <div className="flex items-center space-x-1 border border-neutral-200 rounded-full w-max bg-white p-1">
                  <button
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(quantity - 1)}
                    className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors disabled:opacity-30 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-[11px] font-bold font-mono text-neutral-800">
                    {quantity}
                  </span>
                  <button
                    disabled={quantity >= product.stock}
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors disabled:opacity-30 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                {product.stock > 0 && product.stock <= 5 && (
                  <div className="flex items-center space-x-1.5 text-[10px] text-amber-600 font-bold uppercase tracking-wider">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Only {product.stock} units remaining in storage</span>
                  </div>
                )}
              </div>
            </div>

            {/* Buy Action */}
            <div className="pt-2">
              <button
                disabled={product.stock <= 0}
                onClick={() => onBuyNowClick(product, selectedColor, selectedSize, quantity)}
                className="w-full bg-neutral-900 hover:bg-neutral-950 text-[10px] font-bold tracking-widest uppercase py-4.5 rounded-full hover:shadow-lg transition-all cursor-pointer disabled:bg-neutral-100 disabled:text-neutral-300 disabled:cursor-not-allowed shadow-md shadow-neutral-900/10"
              >
                {product.stock <= 0 ? "Out Of Stock" : "Direct Buy Now // WhatsApp checkout"}
              </button>
            </div>

            {/* Luxury spec tabs layout */}
            <div className="border-t border-neutral-100/80 pt-8 space-y-4">
              <div className="flex space-x-4 border-b border-neutral-100/60 pb-2.5">
                <button
                  onClick={() => setActiveTab("spec")}
                  className={`text-[9px] font-bold tracking-widest uppercase cursor-pointer pb-2 border-b-2 transition-all ${
                    activeTab === "spec"
                      ? "border-neutral-950 text-neutral-900"
                      : "border-transparent text-neutral-400 hover:text-neutral-600"
                  }`}
                >
                  Technical Spec
                </button>
                <button
                  onClick={() => setActiveTab("lens")}
                  className={`text-[9px] font-bold tracking-widest uppercase cursor-pointer pb-2 border-b-2 transition-all ${
                    activeTab === "lens"
                      ? "border-neutral-950 text-neutral-900"
                      : "border-transparent text-neutral-400 hover:text-neutral-600"
                  }`}
                >
                  Lens Details
                </button>
                <button
                  onClick={() => setActiveTab("shipping")}
                  className={`text-[9px] font-bold tracking-widest uppercase cursor-pointer pb-2 border-b-2 transition-all ${
                    activeTab === "shipping"
                      ? "border-neutral-950 text-neutral-900"
                      : "border-transparent text-neutral-400 hover:text-neutral-600"
                  }`}
                >
                  Shipping Policy
                </button>
              </div>

              <div className="text-[10px] text-neutral-400 leading-relaxed uppercase space-y-2 font-mono tracking-wider">
                <AnimatePresence mode="wait">
                  {activeTab === "spec" && (
                    <motion.div
                      key="spec"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <p>• Frame: Italian high-density cellulose acetate.</p>
                      <p>• Hinge: Custom reinforced five-barrel metal joints.</p>
                      <p>• Construction: 100% hand-polished over a 72-hour cycle.</p>
                      <p>• Dimensions: Eye 49mm // Bridge 21mm // Temple 145mm.</p>
                    </motion.div>
                  )}
                  {activeTab === "lens" && (
                    <motion.div
                      key="lens"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <p>• Filter: Full UV400 maximum protection against UVA/UVB.</p>
                      <p>• Digital Shield: Blocks 99% harmful blue-ray emission.</p>
                      <p>• Coating: Scratch-resistant hydrophobic hard coating.</p>
                      <p>• Material: Impact-proof pure optical polymers.</p>
                    </motion.div>
                  )}
                  {activeTab === "shipping" && (
                    <motion.div
                      key="shipping"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-2"
                    >
                      <p>• Delivery: 1-3 Business days across all cities in Morocco.</p>
                      <p>• Price: Free shipping on orders of 2 or more frames.</p>
                      <p>• Cash on Delivery: Pay directly in Cash upon secure home delivery.</p>
                      <p>• Returns: 7-day hassle-free structural swap guarantee.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="mt-28 border-t border-neutral-100/80 pt-16">
            <h2 className="text-sm font-bold tracking-[0.2em] text-neutral-900 uppercase mb-8 font-sans">
              RELATED FRAMEWORKS
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onProductClick(p.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group bg-white border border-neutral-100/90 rounded-[24px] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.035)] transition-all duration-500 cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative aspect-square bg-neutral-50 rounded-[16px] overflow-hidden border border-neutral-100 p-4 flex items-center justify-center">
                    <img
                      src={p.images?.[0] || "/images/placeholder.jpg"}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out rounded-[10px]"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-neutral-900 text-white font-mono text-[8px] font-bold tracking-widest px-2.5 py-0.5 rounded-full uppercase">
                      {p.discount}% OFF
                    </span>
                  </div>
                  <div className="mt-4 px-0.5">
                    <h3 className="text-[11px] font-bold tracking-wider text-neutral-900 uppercase group-hover:text-neutral-500 transition-colors truncate">
                      {p.name}
                    </h3>
                    <div className="flex items-center space-x-2 font-mono text-[10px] mt-1.5">
                      <span className="text-neutral-300 line-through">{p.originalPrice} MAD</span>
                      <span className="text-neutral-950 font-bold">{p.salePrice} MAD</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
