import React from "react";
import { Mail, Instagram, Facebook, Link2 } from "lucide-react";
import { Settings } from "../types";

interface FooterProps {
  settings: Settings;
  setActivePage: (page: string) => void;
}

export default function Footer({ settings, setActivePage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const getCleanWhatsappLink = (num: string) => {
    if (!num) return "#";
    const cleaned = num.replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
      return `https://wa.me/212${cleaned.substring(1)}`;
    }
    return `https://wa.me/${cleaned}`;
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 pt-20 pb-12 border-t border-neutral-900 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        {/* Brand info */}
        <div className="space-y-6">
          <button
            onClick={() => {
              setActivePage("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-white text-xl font-bold tracking-widest uppercase cursor-pointer"
          >
            {settings.logo || "glasses.exe"}
          </button>
          <p className="text-xs text-neutral-500 leading-relaxed tracking-wider uppercase">
            {settings.storeName || "glasses.exe"} is an independent designer eyewear house,
            fusing ultra-minimalist geometries with high-performance digital lenses.
          </p>
          <div className="flex items-center space-x-4">
            {settings.instagramLink && (
              <a
                href={settings.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-white transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {settings.facebookLink && (
              <a
                href={settings.facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-white transition-colors"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
            )}
            {settings.tiktokLink && (
              <a
                href={settings.tiktokLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-white transition-colors flex items-center"
                aria-label="TikTok Profile"
              >
                <span className="text-[10px] font-bold tracking-tighter">TT.</span>
              </a>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white tracking-widest uppercase">
            Collection Nav
          </h4>
          <ul className="space-y-2.5 text-xs tracking-wider uppercase">
            {["Home", "Shop", "About", "FAQ", "Contact"].map((page) => (
              <li key={page}>
                <button
                  onClick={() => {
                    setActivePage(page.toLowerCase());
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {page}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Concierge Services */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white tracking-widest uppercase">
            Concierge Services
          </h4>
          <ul className="space-y-2.5 text-xs tracking-wider uppercase">
            {settings.whatsappNumber1 && (
              <li>
                <a
                  href={getCleanWhatsappLink(settings.whatsappNumber1)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Desk 01: {settings.whatsappNumber1}</span>
                </a>
              </li>
            )}
            {settings.whatsappNumber2 && (
              <li>
                <a
                  href={getCleanWhatsappLink(settings.whatsappNumber2)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Desk 02: {settings.whatsappNumber2}</span>
                </a>
              </li>
            )}
            <li>
              <span className="text-neutral-600">Response Guarantee: 10 mins</span>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white tracking-widest uppercase">
            Inquiries
          </h4>
          <ul className="space-y-3.5 text-xs text-neutral-500">
            <li className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-neutral-400 flex-shrink-0" />
              <a
                href="mailto:tahasalhi220@gmail.com"
                className="hover:text-white transition-colors font-mono lowercase"
              >
                tahasalhi220@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Border & Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[10px] tracking-widest text-neutral-600 uppercase font-mono">
          {settings.footerText || `© ${currentYear} glasses.exe. Engineered for vision.`}
        </p>
        <p className="text-[10px] tracking-widest text-neutral-600 uppercase font-mono">
          Hand-crafted in high-density Italian acetate
        </p>
      </div>
    </footer>
  );
}
