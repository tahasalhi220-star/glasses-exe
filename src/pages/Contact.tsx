import React, { useState } from "react";
import { Mail, Send, Check } from "lucide-react";
import { Settings } from "../types";

interface ContactProps {
  settings: Settings;
}

export default function Contact({ settings }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const num1 = settings.whatsappNumber1 || "0657537383";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    // Compile a beautiful inquiry message to open in WhatsApp!
    const text = `Hello glasses.exe, I am writing an inquiry via the website contact form.
Name: ${name}
Email: ${email || "Not provided"}
Inquiry: ${message}`;

    const cleanedNum = num1.replace(/\D/g, "");
    const waLink = `https://wa.me/212${cleanedNum.substring(1)}?text=${encodeURIComponent(text)}`;
    
    setSubmitted(true);
    setTimeout(() => {
      window.open(waLink, "_blank");
      setName("");
      setEmail("");
      setMessage("");
      setSubmitted(false);
    }, 1500);
  };

  return (
    <div className="bg-neutral-50/40 min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 font-sans uppercase">
        {/* Editorial Header */}
        <div className="space-y-4 mb-12 text-center lg:text-left">
          <span className="text-[10px] tracking-[0.3em] font-bold text-neutral-400 font-mono block">
            GLASSES.EXE CUSTOMER DESK
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
            CONCIERGE TOUCHPOINTS
          </h1>
          <p className="text-xs text-neutral-500 max-w-xl leading-relaxed normal-case">
            Speak with our design representatives or connect directly with our active digital concierges. We guarantee rapid concierge feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Side: Contact Information Bento Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Card 1: WhatsApp 1 */}
            <div className="p-8 bg-white border border-neutral-100/90 rounded-[28px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-4 flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.705 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <span className="text-[8px] font-mono tracking-widest text-emerald-500 font-bold bg-emerald-50 px-2.5 py-1 rounded-full uppercase">
                  Active
                </span>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-neutral-900">WhatsApp 1</h3>
                <p className="text-[10px] text-neutral-500 font-mono mt-1.5">0657537383</p>
              </div>
              <div className="pt-2">
                <a
                  href="https://wa.me/212657537383"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[10px] font-bold tracking-widest text-neutral-950 border-b border-neutral-900 hover:border-emerald-500 hover:text-emerald-600 transition-all uppercase"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>
            </div>

            {/* Card 2: WhatsApp 2 */}
            <div className="p-8 bg-white border border-neutral-100/90 rounded-[28px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-4 flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.705 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <span className="text-[8px] font-mono tracking-widest text-emerald-500 font-bold bg-emerald-50 px-2.5 py-1 rounded-full uppercase">
                  Active
                </span>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-neutral-900">WhatsApp 2</h3>
                <p className="text-[10px] text-neutral-500 font-mono mt-1.5">0644434782</p>
              </div>
              <div className="pt-2">
                <a
                  href="https://wa.me/212644434782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[10px] font-bold tracking-widest text-neutral-950 border-b border-neutral-900 hover:border-emerald-500 hover:text-emerald-600 transition-all uppercase"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>
            </div>

            {/* Card 3: Email */}
            <div className="p-8 bg-white border border-neutral-100/90 rounded-[28px] shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all duration-300 space-y-4 flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-800 shadow-sm">
                <Mail className="w-4 h-4 stroke-[1.5]" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-wider text-neutral-900">Concierge Mail Desk</h3>
                <p className="text-[10px] text-neutral-400 font-mono normal-case mt-1.5 select-all">
                  tahasalhi220@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form Bento Card */}
          <div className="lg:col-span-7 bg-white border border-neutral-100/90 rounded-[32px] p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.01)] flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-neutral-900 mb-8">
                TRANSMIT DIRECT INQUIRY
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="E.G., SOFIA BENNANI"
                      className="w-full px-5 py-4 border border-neutral-200 rounded-full text-[10px] font-bold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50 placeholder-neutral-300 tracking-wider"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="SOFIA@EXAMPLE.COM"
                      className="w-full px-5 py-4 border border-neutral-200 rounded-full text-[10px] font-bold lowercase outline-none focus:border-neutral-900 bg-neutral-50/50 placeholder-neutral-300 tracking-wider"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold tracking-widest text-neutral-400 block font-mono">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="DESCRIBE THE ASSISTANCE YOU NEED..."
                    className="w-full px-5 py-4.5 border border-neutral-200 rounded-[20px] text-[10px] font-bold uppercase outline-none focus:border-neutral-900 bg-neutral-50/50 placeholder-neutral-300 resize-none tracking-wider leading-relaxed"
                  />
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitted}
                    className="w-full bg-neutral-900 hover:bg-neutral-950 text-white text-[10px] font-bold tracking-widest uppercase py-4 rounded-full transition-colors cursor-pointer flex items-center justify-center space-x-3 disabled:bg-neutral-100 disabled:text-neutral-300 shadow-md shadow-neutral-900/10"
                  >
                    {submitted ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>Transmitting to WhatsApp...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 stroke-[1.5]" />
                        <span>Submit & Open WhatsApp Concierge</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
