import React, { useState } from "react";
import { MessageCircle, X, ChevronRight, MessageSquareCode } from "lucide-react";
import { Settings } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface FloatingWhatsAppProps {
  settings: Settings;
}

export default function FloatingWhatsApp({ settings }: FloatingWhatsAppProps) {
  const [isOpen, setIsOpen] = useState(false);

  const num1 = settings.whatsappNumber1 || "0657537383";
  const num2 = settings.whatsappNumber2 || "0644434782";

  // Clean numbers for links (assuming Moroccan numbers +212)
  const getWhatsAppLink = (num: string) => {
    const cleaned = num.replace(/\D/g, "");
    // If it starts with 06 or 07, strip 0 and add 212
    if (cleaned.startsWith("0")) {
      return `https://wa.me/212${cleaned.substring(1)}?text=Hello%20glasses.exe,%20I%20have%20a%20question%20about%20your%20luxury%20eyewear%20collection.`;
    }
    return `https://wa.me/${cleaned}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-2xl border border-neutral-100 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-neutral-950 p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold tracking-widest uppercase">CONCIERGE ONLINE</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 className="text-sm font-bold tracking-wider mt-2">How can we assist you?</h4>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Select an executive concierge to open a chat.
              </p>
            </div>

            {/* Agent Options */}
            <div className="p-4 space-y-3 bg-neutral-50/50">
              {/* Agent 1 */}
              <a
                href={getWhatsAppLink(num1)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-100 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center text-white text-xs font-bold tracking-widest font-mono">
                      G1
                    </div>
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-neutral-800">Concierge Desk // 01</h5>
                    <p className="text-[10px] text-neutral-400">Response time: Instant</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Agent 2 */}
              <a
                href={getWhatsAppLink(num2)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-100 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center text-white text-xs font-bold tracking-widest font-mono">
                      G2
                    </div>
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-neutral-800">Concierge Desk // 02</h5>
                    <p className="text-[10px] text-neutral-400">Response time: Instant</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Footer notice */}
            <div className="p-3 text-center border-t border-neutral-50 bg-white">
              <span className="text-[10px] text-neutral-400 tracking-wider font-mono">
                GLASSES.EXE SUPPORT SYSTEM
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-neutral-900 text-white p-4 rounded-full shadow-2xl hover:bg-neutral-950 transition-colors focus:outline-none cursor-pointer flex items-center justify-center"
        aria-label="Contact Concierge"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full" />
        {isOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <MessageCircle className="w-6 h-6 stroke-[1.5]" />}
      </motion.button>
    </div>
  );
}
