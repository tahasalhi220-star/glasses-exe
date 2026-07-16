import React from "react";
import { ArrowRight, Eye, Flame, Shield, Sparkles, Award } from "lucide-react";
import { Product } from "../types";
import { motion } from "motion/react";

interface HomeProps {
  products: Product[];
  setActivePage: (page: string) => void;
  onProductClick: (id: string) => void;
  onBuyNowClick: (product: Product) => void;
}

export default function Home({
  products,
  setActivePage,
  onProductClick,
  onBuyNowClick,
}: HomeProps) {
  // Get featured / best seller frames
  const bestSellers = products.filter((p) => p.category === "Best Seller" || p.id === "prod_obsidian" || p.id === "prod_amber").slice(0, 3);
  const featured = products.slice(0, 4);

  return (
    <div className="pt-24 pb-12 font-sans bg-neutral-50/40">
      {/* Hero Section - Designed as a beautiful Bento Box Grid */}
      <section className="px-6 md:px-12 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
          
          {/* Bento Cell 1: Brand Copy, Statement & Call To Actions */}
          <div className="lg:col-span-7 bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.025)] hover:border-neutral-200/50 transition-all duration-500 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 uppercase font-mono block">
                SPRING / SUMMER COLLECTION 2026
              </span>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-900 leading-[1.1] uppercase">
                See The Future.<br />
                <span className="text-neutral-400">Wear </span>
                <span className="text-neutral-900 font-black lowercase relative inline-block">
                  glasses.exe
                  <span className="absolute bottom-1.5 left-0 w-full h-[3px] bg-neutral-950" />
                </span>
              </h1>
              <p className="text-xs md:text-sm text-neutral-500 leading-relaxed tracking-wide uppercase max-w-lg">
                Premium eyewear designed for style, comfort, and everyday confidence. Engineered with high-density Italian acetate and specialized optical lenses.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={() => {
                  setActivePage("shop");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-neutral-900 text-white text-[10px] font-bold tracking-widest uppercase px-8 py-4.5 rounded-full hover:bg-neutral-950 transition-all duration-300 cursor-pointer flex items-center justify-center space-x-3 shadow-lg shadow-neutral-900/10"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4 stroke-[2]" />
              </button>
              <button
                onClick={() => {
                  setActivePage("about");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="border border-neutral-200 text-neutral-950 text-[10px] font-bold tracking-widest uppercase px-8 py-4.5 rounded-full hover:bg-neutral-50 hover:border-neutral-400 transition-all duration-300 cursor-pointer flex items-center justify-center"
              >
                Discover Brand Story
              </button>
            </div>

            {/* Micro stats banner integrated within the bento */}
            <div className="pt-8 border-t border-neutral-100 grid grid-cols-3 gap-6 font-mono text-[10px] tracking-widest text-neutral-400">
              <div>
                <span className="block text-neutral-900 font-bold text-sm">ITALY</span>
                <span>RAW ACETATE</span>
              </div>
              <div>
                <span className="block text-neutral-900 font-bold text-sm">UV400</span>
                <span>MAX EYE GUARD</span>
              </div>
              <div>
                <span className="block text-neutral-900 font-bold text-sm">100%</span>
                <span>HAND-POLISHED</span>
              </div>
            </div>
          </div>

          {/* Bento Cell 2: Large Visual Showcase */}
          <div className="lg:col-span-5 bg-white border border-neutral-100/90 rounded-[32px] p-3 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.025)] hover:border-neutral-200/50 transition-all duration-500 flex flex-col justify-between group min-h-[450px]">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-neutral-50 border border-neutral-100 flex-1 flex flex-col justify-end">
              <img
                src={products[0]?.images?.[0] || "/images/frame_obsidian_1784146697045.jpg"}
                alt="Glasses.exe Obsidian hero frame"
                className="absolute inset-0 w-full h-full object-cover scale-[1.02] group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating detail tag - Styled as a sleek bento pill */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md border border-white/40 p-4 rounded-2xl flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-[9px] tracking-widest font-bold text-neutral-400 uppercase font-mono block">
                    BEST SELLER FRAME
                  </span>
                  <span className="text-[11px] font-bold tracking-widest text-neutral-900 uppercase">
                    {products[0]?.name || "frame.01 // OBSIDIAN"}
                  </span>
                </div>
                <button
                  onClick={() => products[0] && onProductClick(products[0].id)}
                  className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-neutral-950 transition-colors cursor-pointer focus:outline-none"
                  aria-label="View Details"
                >
                  <Eye className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Materials and Craftsmanship Banner - Structured Bento Grid */}
      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto">
        <div className="bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
            <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 uppercase font-mono block">
              ENGINEERED PRECISION
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 uppercase">
              RE-DEFINING EYEWEAR LUXURY
            </h2>
            <p className="text-xs text-neutral-500 uppercase leading-relaxed max-w-lg mx-auto">
              We discard the mass-manufacturing template. Each frame undergoes a meticulous 72-hour milling, hand-polishing, and hardware mounting process.
            </p>
          </div>

          {/* Asymmetric modular look in Bento design */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-[24px] space-y-4 hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-neutral-900 border border-neutral-100 shadow-sm">
                <Award className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-900">Italian Acetate</h3>
              <p className="text-[10px] text-neutral-400 uppercase leading-relaxed normal-case">
                Formed from biological cotton fibers. Our acetate preserves deep coloration, rich gradients, and offers premium skin comfort.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-[24px] space-y-4 hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-neutral-900 border border-neutral-100 shadow-sm">
                <Shield className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-900">Digital Blue Light Guard</h3>
              <p className="text-[10px] text-neutral-400 uppercase leading-relaxed normal-case">
                Specialized molecular lenses block 99% of harmful digital blue emissions, preventing ocular fatigue without heavy yellow tints.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-[24px] space-y-4 hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-neutral-900 border border-neutral-100 shadow-sm">
                <Sparkles className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-900">Signature Core Wire</h3>
              <p className="text-[10px] text-neutral-400 uppercase leading-relaxed normal-case">
                An internal metal skeleton engraved with modern digital circuitry, visible through transparent crystal frames.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section - Clean Bento Cards Grid */}
      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 px-4">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 uppercase font-mono block">
                CURATED PICKS
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 uppercase">
                THE ICONIC SERIES
              </h2>
            </div>
            <button
              onClick={() => {
                setActivePage("shop");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group text-xs font-bold tracking-widest uppercase text-neutral-950 hover:text-neutral-500 transition-colors flex items-center space-x-2 cursor-pointer focus:outline-none"
            >
              <span>Explore Full Catalog</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Cards Grid formatted as compact bento bricks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bestSellers.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-neutral-100/95 rounded-[28px] overflow-hidden p-4 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:border-neutral-200/50 transition-all duration-500 flex flex-col justify-between group"
              >
                <div className="flex-1">
                  {/* Badge & Image Container */}
                  <div className="relative aspect-square rounded-[20px] overflow-hidden bg-neutral-50 border border-neutral-100 flex items-center justify-center p-4">
                    <img
                      src={product.images?.[0] || "/images/placeholder.jpg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out rounded-[14px]"
                      referrerPolicy="no-referrer"
                    />

                    {/* Discount Tag inside the bento cell */}
                    <span className="absolute top-3 left-3 bg-neutral-900 text-white font-mono text-[9px] font-bold tracking-widest px-2.5 py-1 flex items-center rounded-full uppercase">
                      <Flame className="w-3 h-3 text-red-500 fill-red-500 stroke-[1.5] mr-1" />
                      <span>{product.discount}% OFF</span>
                    </span>

                    {/* Stock Alert */}
                    {product.stock <= 0 && (
                      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] flex items-center justify-center rounded-[20px]">
                        <span className="bg-red-500 text-white font-bold text-xs tracking-widest uppercase px-4 py-2">
                          Out Of Stock
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Copy Area */}
                  <div className="mt-5 px-1 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        onClick={() => onProductClick(product.id)}
                        className="text-xs font-bold tracking-wider text-neutral-900 uppercase hover:text-neutral-500 transition-colors cursor-pointer truncate flex-1"
                      >
                        {product.name}
                      </h3>
                      <div className="flex items-center space-x-1.5 font-mono text-[11px] flex-shrink-0">
                        <span className="text-neutral-300 line-through">
                          {product.originalPrice} MAD
                        </span>
                        <span className="text-neutral-950 font-bold">
                          {product.salePrice} MAD
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-neutral-400 leading-relaxed uppercase truncate normal-case">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Buy Button inside bento cell */}
                <div className="mt-5 px-1">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onProductClick(product.id)}
                      className="border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 text-[9px] font-bold tracking-widest uppercase py-3 rounded-full transition-colors cursor-pointer text-center"
                    >
                      Detail Spec
                    </button>
                    <button
                      disabled={product.stock <= 0}
                      onClick={() => onBuyNowClick(product)}
                      className="bg-neutral-900 hover:bg-neutral-950 text-white text-[9px] font-bold tracking-widest uppercase py-3 rounded-full transition-colors cursor-pointer disabled:bg-neutral-100 disabled:text-neutral-300 disabled:cursor-not-allowed"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Grid Block with Large Image - Unified Bento Box */}
      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Campaign specifications - Left Bento Box */}
          <div className="lg:col-span-5 bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.025)] hover:border-neutral-200/50 transition-all duration-500 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 uppercase font-mono block">
                CAMPAIGN 2026
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 uppercase leading-[1.1]">
                FRAME.03 // CRYSTAL EDGE
              </h2>
              <p className="text-xs text-neutral-500 uppercase leading-relaxed">
                Crafted for creatives who value transparency and architectural symmetry. Featuring polished transparent crystal frames paired with deep-smoked hardware details. Equipped with high-fidelity blue light digital block lenses.
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={() => onProductClick("prod_crystal")}
                className="bg-neutral-900 text-white text-[10px] font-bold tracking-widest uppercase px-8 py-4 rounded-full hover:bg-neutral-950 transition-colors cursor-pointer flex items-center space-x-3 shadow-lg shadow-neutral-900/5"
              >
                <span>View Campaign Spec</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Campaign Showcase Image - Right Bento Box */}
          <div className="lg:col-span-7 bg-white border border-neutral-100/90 rounded-[32px] p-3 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.025)] hover:border-neutral-200/50 transition-all duration-500 relative group aspect-[16/10] lg:aspect-auto">
            <div className="w-full h-full rounded-[24px] overflow-hidden bg-neutral-50 border border-neutral-100">
              <img
                src="/images/frame_crystal_1784146724530.jpg"
                alt="Campaign frame"
                className="w-full h-full object-cover scale-[1.01] group-hover:scale-[1.04] transition-transform duration-[1.2s] ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Customer Reviews Section - Bento Grid bricks of testimonials */}
      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto">
        <div className="bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
          <div className="text-center space-y-4 mb-16">
            <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 uppercase font-mono block">
              EDITORIAL PRAISE
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 uppercase">
              REVIEWS FROM THE LOOKBOOK
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4 p-8 bg-neutral-50 rounded-[24px] border border-neutral-100/60 flex flex-col justify-between hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300">
              <p className="text-[11px] text-neutral-500 uppercase leading-relaxed italic normal-case">
                "glasses.exe has completely re-set my expectations of premium acetate frames. The weight, the polished shine, and the geometric precision of frame.01 are absolute masterpieces."
              </p>
              <div className="border-t border-neutral-100/80 pt-4 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold tracking-wider text-neutral-900 uppercase">
                    Sofia Bennani
                  </span>
                  <span className="text-[9px] tracking-widest text-neutral-400 font-mono uppercase">
                    Rabat, Morocco
                  </span>
                </div>
                <div className="flex text-amber-400 text-[10px]">★★★★★</div>
              </div>
            </div>

            <div className="space-y-4 p-8 bg-neutral-50 rounded-[24px] border border-neutral-100/60 flex flex-col justify-between hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300">
              <p className="text-[11px] text-neutral-500 uppercase leading-relaxed italic normal-case">
                "The blue light blocking capabilities of these frames are top-tier. I code for 10 hours a day and the ocular strain reduction was immediate. Incredible minimal design."
              </p>
              <div className="border-t border-neutral-100/80 pt-4 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold tracking-wider text-neutral-900 uppercase">
                    Anas El Mansouri
                  </span>
                  <span className="text-[9px] tracking-widest text-neutral-400 font-mono uppercase">
                    Casablanca, Morocco
                  </span>
                </div>
                <div className="flex text-amber-400 text-[10px]">★★★★★</div>
              </div>
            </div>

            <div className="space-y-4 p-8 bg-neutral-50 rounded-[24px] border border-neutral-100/60 flex flex-col justify-between hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300">
              <p className="text-[11px] text-neutral-500 uppercase leading-relaxed italic normal-case">
                "Stunning packaging and impeccable concierge assistance. The WhatsApp checkout process was completely smooth. I will be ordering the amber frames for summer campaigns next."
              </p>
              <div className="border-t border-neutral-100/80 pt-4 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold tracking-wider text-neutral-900 uppercase">
                    Lina Tagma
                  </span>
                  <span className="text-[9px] tracking-widest text-neutral-400 font-mono uppercase">
                    Marrakech, Morocco
                  </span>
                </div>
                <div className="flex text-amber-400 text-[10px]">★★★★★</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
