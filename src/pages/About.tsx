import React from "react";
import { Eye, Shield, Activity, Award } from "lucide-react";

export default function About() {
  return (
    <div className="bg-neutral-50/40 min-h-screen pt-32 pb-24 font-sans uppercase">
      {/* Editorial Header */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-6 mb-16">
        <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 font-mono block">
          DESIGN CREATIVE DIRECTIVE
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
          ENGINEERED SYMMETRY.<br />
          VISION RESOLVED.
        </h1>
        <div className="w-12 h-px bg-neutral-900 mx-auto my-6" />
        <p className="text-xs md:text-sm text-neutral-500 leading-relaxed tracking-wider max-w-2xl mx-auto normal-case">
          Established in 2026, <span className="font-bold text-neutral-900">glasses.exe</span> was built to reject the bloated, over-decorated design conventions of the commercial eyewear industry. We build raw, architectural optical instruments designed for absolute clarity.
        </p>
      </section>

      {/* Visual story grid - Styled as Bento box */}
      <section className="px-6 md:px-12 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Column 1 - Copy Bento box */}
          <div className="lg:col-span-7 bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.01)] flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 font-mono block">
                01 // THE DESIGN CORE
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                RAW ITALIAN COTTON ACETATE
              </h2>
              <p className="text-xs text-neutral-400 leading-relaxed normal-case">
                Our frames begin as raw cellulose acetate sheets imported directly from premium biological producers in Italy. Formed from pure plant and cotton fibers, this raw organic substrate undergoes continuous aging, thermal treating, and hydraulic pressing, giving the material a deep tactile warmth and organic resistance.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-neutral-100/80 font-mono text-[10px] tracking-widest text-neutral-400">
              <div>
                <span className="block text-neutral-900 font-bold text-sm">72 HOURS</span>
                <span>TUMBLING POLISH</span>
              </div>
              <div>
                <span className="block text-neutral-900 font-bold text-sm">BIO-BASED</span>
                <span>COTTON CELLULOSE</span>
              </div>
            </div>
          </div>

          {/* Column 2 - Image Showcase Bento box */}
          <div className="lg:col-span-5 bg-white border border-neutral-100/90 rounded-[32px] p-3 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.025)] hover:border-neutral-200/50 transition-all duration-500 relative aspect-[16/10] lg:aspect-auto">
            <div className="w-full h-full rounded-[24px] overflow-hidden bg-neutral-50 border border-neutral-100">
              <img
                src="/images/frame_amber_1784146736121.jpg"
                alt="Glasses.exe material study"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Pillars of vision - Styled as a 4-card Bento grid */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.01)]">
          <div className="text-center space-y-4 mb-16">
            <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 font-mono block">
              MANUFACTURING COMPLIANCE
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
              OUR DESIGN CHARTER
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-[24px] space-y-4 text-center hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-neutral-900 border border-neutral-100 shadow-sm">
                <Eye className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-bold tracking-widest text-neutral-900">Absolute Optics</h3>
              <p className="text-[10px] text-neutral-400 leading-relaxed normal-case">
                Fitted with high-purity optical grade molecular polymers that prevent chromatic aberrations and lens distortions.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-[24px] space-y-4 text-center hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-neutral-900 border border-neutral-100 shadow-sm">
                <Shield className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-bold tracking-widest text-neutral-900">Digital Immunity</h3>
              <p className="text-[10px] text-neutral-400 leading-relaxed normal-case">
                Proprietary light-ray blocking technology integrated within the substrate to guard against screen-derived blue rays.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-[24px] space-y-4 text-center hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-neutral-900 border border-neutral-100 shadow-sm">
                <Activity className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-bold tracking-widest text-neutral-900">Kinetic Comfort</h3>
              <p className="text-[10px] text-neutral-400 leading-relaxed normal-case">
                Custom-profiled temple widths and ergonomic weight balances that prevent pressure points on your ears and nasal bridge.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-100 p-8 rounded-[24px] space-y-4 text-center hover:bg-white hover:border-neutral-200/60 hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-neutral-900 border border-neutral-100 shadow-sm">
                <Award className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-bold tracking-widest text-neutral-900">Hardware Grade</h3>
              <p className="text-[10px] text-neutral-400 leading-relaxed normal-case">
                We mount custom 5-barrel steel hinge complexes engineered to withstand thousands of adjustments without wearing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
