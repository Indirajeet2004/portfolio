import React, { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const encode = (data: Record<string, string>) =>
  new URLSearchParams(data).toString();

export default function ContactForm() {
  const { season } = useTheme();
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "portfolio-contact",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          "bot-field": "",
        }),
      });
      setStatus("done");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      console.error("Form submission error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-12 px-6 bg-panel/50 border border-walnut/30 backdrop-blur-sm rounded-lg shadow-2xl relative overflow-hidden my-24">
      <div className="mb-6 text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-bronze/60 mb-2">Correspondence</p>
        <h2 className="text-3xl font-serif text-parchment tracking-widest uppercase">Send a Message</h2>
      </div>
      
      <form
        name="portfolio-contact"
        onSubmit={handleSubmit}
        className="grid gap-6 max-w-2xl mx-auto relative z-10"
        data-netlify="true"
        netlify-honeypot="bot-field"
      >
        <input type="hidden" name="form-name" value="portfolio-contact" />
        <p className="hidden">
          <label>Don’t fill this out if you’re human: <input name="bot-field" value="" readOnly /></label>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-bronze/70">Name</label>
            <input 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Your name" 
              required 
              className="w-full bg-bg/40 border border-walnut/40 p-3 text-parchment focus:border-amber outline-none transition-colors rounded-lg font-sans"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-bronze/70">Email</label>
            <input 
              name="email" 
              type="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="Your email" 
              required 
              className="w-full bg-bg/40 border border-walnut/40 p-3 text-parchment focus:border-amber outline-none transition-colors rounded-lg font-sans"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-bronze/70">Phone Number</label>
          <input 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            placeholder="Phone (optional)" 
            className="w-full bg-bg/40 border border-walnut/40 p-3 text-parchment focus:border-amber outline-none transition-colors rounded-lg font-sans"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-bronze/70">Message</label>
          <textarea 
            name="message" 
            value={formData.message} 
            onChange={handleChange} 
            placeholder="Your message..." 
            rows={5} 
            required 
            className="w-full bg-bg/40 border border-walnut/40 p-3 text-parchment focus:border-amber outline-none transition-colors resize-none rounded-lg font-sans"
          />
        </div>

        <button 
          type="submit" 
          disabled={status === "sending"}
          className="bg-walnut hover:bg-bronze text-parchment font-serif py-4 px-8 border border-amber/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden rounded-lg mt-4"
        >
          <span className="relative z-10 text-sm tracking-[0.2em] uppercase">
            {status === "sending" ? "Sealing Envelope..." : "Send Message"}
          </span>
          <div className="absolute inset-0 bg-amber/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>

        {status === "done" && (
          <p className="text-amber text-center font-serif mt-4 animate-in fade-in slide-in-from-top-2 duration-500">
            Archive sealed: Your message has been safely delivered.
          </p>
        )}
        {status === "error" && (
          <p className="text-red-400 text-center font-serif mt-4 animate-in fade-in slide-in-from-top-2 duration-500">
            Delivery failed: The spirits of the archive are restless. Please try again.
          </p>
        )}
      </form>

      {/* Decorative frame corner accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-bronze/20"></div>
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-bronze/20"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-bronze/20"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-bronze/20"></div>
    </section>
  );
}
