// src/components/Contact.jsx - With updated LinkedIn & GitHub links
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setErrorMessage("");

    const serviceId = "service_enonwyr";
    const templateId = "template_tkflk27";
    const publicKey = "kAmrTCwO_bD5gsSFD";

    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      message: form.message,
      to_name: "Shristi Tiwari",
      to_email: "Pihutiwari9595@gmail.com",
      reply_to: form.email,
    };

    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      console.log("✅ Success!", response);
      setLoading(false);
      setSuccess(true);
      
      setForm({
        name: "",
        email: "",
        message: "",
      });
      
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
      
    } catch (error) {
      console.log("❌ Error:", error);
      setLoading(false);
      setError(true);
      setErrorMessage(error.text || "Failed to send message. Please try again.");
      
      setTimeout(() => {
        setError(false);
        setErrorMessage("");
      }, 5000);
    }
  };

  // Certifications Data
  const certifications = [
    "Full-Stack Developer Internship Certificate — YashviTech IT Solution Pvt. Ltd.",
    "Python Internship Certificate — Seed It Solution",
    "Cyber Security, Cloud Computing, Graphic Design & Web Design — Avish Educom"
  ];

  return (
    <section id="contact" className="relative py-24 px-6 md:px-16 text-white">
      
      {/* HEADING */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto mb-12 max-w-4xl text-center"
      >
        <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-5 py-2 text-sm tracking-[0.2em] text-primary uppercase">
          Contact Me
        </span>
        <h2 className="mt-6 text-5xl md:text-7xl font-black leading-tight">
          Let's Create
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {" "}
            Something Amazing
          </span>
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          Open for internships, freelance projects & collaborations 🚀
        </p>
        
        {/* CERTIFICATIONS - Heading ke niche */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <h3 className="text-base font-bold text-gradient mb-3 flex items-center justify-center gap-2">
              <span>🎓</span> Certifications
            </h3>
            <div className="space-y-2">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-center gap-2 group"
                >
                  <svg className="w-3.5 h-3.5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-300 text-xs text-center group-hover:text-white transition-colors">
                    {cert}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* MAIN GRID */}
      <div className="relative z-10 mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        
        {/* LEFT SIDE - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
        >
          <h3 className="text-4xl font-black leading-tight text-gradient">
            Have a project idea?
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-gray-300">
            I love crafting modern, premium and interactive web experiences.
          </p>

          {/* CONTACT CARDS */}
          <div className="mt-10 space-y-5">
            {/* EMAIL */}
            <motion.div whileHover={{ scale: 1.02 }} className="group flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-primary/40 hover:bg-primary/5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 text-2xl">📧</div>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <a href="mailto:Pihutiwari9595@gmail.com" className="text-lg font-semibold transition group-hover:text-primary">
                  Pihutiwari9595@gmail.com
                </a>
              </div>
            </motion.div>

            {/* LINKEDIN - Updated Link */}
            <motion.div whileHover={{ scale: 1.02 }} className="group flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-secondary/40 hover:bg-secondary/5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/20 text-2xl">🔗</div>
              <div>
                <p className="text-sm text-gray-400">LinkedIn</p>
                <a 
                  href="https://www.linkedin.com/in/shristi-tiwari2601" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-lg font-semibold transition group-hover:text-secondary"
                >
                  View Profile
                </a>
              </div>
            </motion.div>

            {/* GITHUB - Added New Card */}
            <motion.div whileHover={{ scale: 1.02 }} className="group flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-accent/5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/20 text-2xl">🐙</div>
              <div>
                <p className="text-sm text-gray-400">GitHub</p>
                <a 
                  href="https://github.com/shri01-26" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-lg font-semibold transition group-hover:text-accent"
                >
                  View Profile
                </a>
              </div>
            </motion.div>

            {/* LOCATION */}
            <motion.div whileHover={{ scale: 1.02 }} className="group flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-primary/40 hover:bg-primary/5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 text-2xl">📍</div>
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="text-lg font-semibold text-white">Bhilai, Chhattisgarh</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT SIDE - Form */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 md:p-10"
        >
          <h3 className="text-4xl font-black text-gradient">Send Message ✨</h3>
          <p className="mt-3 text-gray-300">Fill the form and I'll get back to you soon.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required
              className="w-full rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20" />
            <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required
              className="w-full rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20" />
            <textarea name="message" rows="6" placeholder="Write your message..." value={form.message} onChange={handleChange} required
              className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20" />

            <AnimatePresence>
              {success && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400">
                  ✅ Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                  ❌ {errorMessage || "Failed to send message. Please try again."}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button whileHover={{ scale: 1.02, boxShadow: "0 0 35px rgba(99,102,241,0.4)" }} whileTap={{ scale: 0.98 }}
              disabled={loading} type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary py-4 text-lg font-bold text-white disabled:opacity-50">
              {loading ? "Sending..." : "Send Message 🚀"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;