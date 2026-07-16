import React, { useState } from "react";
import { ChevronDown, Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "How does the WhatsApp order process work?",
      answer:
        "Since we prioritize personalized concierge service, we process transactions directly via WhatsApp. Once you click 'Buy Now' and submit our streamlined details form, you can choose one of our active executive concierges. This opens a secure WhatsApp thread with a compiled draft detailing your exact frame specifications, pricing, and shipping information. The agent will confirm your order details instantly.",
    },
    {
      question: "What are your delivery times and rates in Morocco?",
      answer:
        "We deliver to all cities in Morocco (including Casablanca, Rabat, Marrakech, Tangier, Agadir, and Fez). Standard shipping takes 1 to 3 business days. Shipping is completely free if you purchase two or more frames. For a single frame, a flat delivery fee of 30 MAD is applied at confirmation.",
    },
    {
      question: "Do you support Cash on Delivery (COD)?",
      answer:
        "Yes, absolutely. To maximize buyer security, we operate entirely on a Cash on Delivery (COD) basis. You do not need to enter any credit card details or bank transfers online. You simply pay our courier agent in cash upon receiving your secure glasses.exe package.",
    },
    {
      question: "What is your return and exchange policy?",
      answer:
        "We offer a 7-day structural exchange guarantee. If your frame has any manufacturing anomalies or the sizing is not comfortable, contact your designated concierge on WhatsApp. We will coordinate a direct courier exchange to swap the frames seamlessly at no extra cost.",
    },
    {
      question: "Are your Blue Light digital lenses yellow?",
      answer:
        "No. Our specialized Blue Light blocking lenses are engineered using advanced light-filtering polymer molecules. This prevents harmful high-frequency screens rays (415-455nm) from reaching your retinas while maintaining a polished, highly clear cosmetic transparency without the unsightly yellow tint of cheap computer glasses.",
    },
    {
      question: "Can I replace your lenses with prescription medical lenses?",
      answer:
        "Yes. All glasses.exe frames are designed with custom optical grooves and robust Italian acetate structures, making them perfectly compatible with prescription lenses. You can easily take our frames to any local optician or lab to mount your personalized prescription lenses.",
    },
  ];

  return (
    <div className="bg-neutral-50/40 min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto font-sans uppercase">
        {/* Page Header */}
        <div className="space-y-4 mb-12 text-center">
          <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 font-mono block">
            GLASSES.EXE CUSTOMER DESK
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
            FREQUENTLY ENCOUNTERED QUESTIONS
          </h1>
          <p className="text-xs text-neutral-500 max-w-lg mx-auto leading-relaxed normal-case">
            Need immediate assistance? Speak directly with our executive desk or browse our technical policies below.
          </p>
        </div>

        {/* Accordions Container wrapped as a beautiful Bento Card */}
        <div className="bg-white border border-neutral-100/90 rounded-[32px] p-6 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.01)] space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border border-neutral-100 rounded-[20px] bg-neutral-50/50 hover:bg-neutral-50/80 transition-colors overflow-hidden"
              >
                {/* Trigger button */}
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-xs font-bold tracking-wider text-neutral-900 flex items-center gap-3">
                    <HelpCircle className="w-4.5 h-4.5 text-neutral-400 stroke-[1.5] flex-shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <div className="text-neutral-500">
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.5]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.5]" />
                    )}
                  </div>
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-neutral-100/40 text-xs text-neutral-500 leading-relaxed normal-case tracking-wide">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
