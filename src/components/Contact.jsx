import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const contactInfo = [
    {
      icon: <Mail className="text-blue-400" size={20} />,
      label: "Email",
      val: "hahirwa014@gmail.com",
      href: "mailto:hahirwa014@gmail.com"
    },
    {
      icon: <Phone className="text-cyan-400" size={20} />,
      label: "Phone",
      val: "+250 780 384 021",
      href: "tel:+250780384021"
    },
    {
      icon: <LinkedinIcon className="text-blue-500" size={20} />,
      label: "LinkedIn",
      val: "linkedin.com/in/raissa-hahirwa",
      href: "https://linkedin.com"
    },
    {
      icon: <GithubIcon className="text-slate-300" size={20} />,
      label: "GitHub",
      val: "github.com/raissa-hahirwa",
      href: "https://github.com"
    },
    {
      icon: <MapPin className="text-accent-orange" size={20} />,
      label: "Location",
      val: "Kigali, Rwanda",
      href: "#"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <span className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-widest block mb-2">// Let's Connect</span>
          <h2 className="text-3xl sm:text-4xl font-poppins font-extrabold text-white">
            Contact Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-3 mx-auto md:mx-0 rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-poppins font-bold text-white mb-2">
              Reach Out Directly
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
              Have an internship open, want to collaborate on a software solution, or discuss basketball strategies? Feel free to connect!
            </p>

            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? "_blank" : undefined}
                  rel={info.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-xl border border-blue-500/10 bg-[#0c142b]/40 hover:border-cyan-500/30 hover:bg-[#101d3b]/50 transition-all group"
                >
                  <div className="p-2.5 bg-blue-500/5 rounded-lg border border-blue-500/10 group-hover:scale-105 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono block">
                      {info.label}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {info.val}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-blue-500/10 shadow-2xl relative"
            >
              <h3 className="text-lg font-poppins font-bold text-white mb-6">
                Send a Message
              </h3>

              {isSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 size={48} className="text-cyan-400 mb-4 animate-bounce" />
                  <h4 className="font-poppins font-bold text-white text-lg mb-2">Message Sent Successfully!</h4>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-xs leading-relaxed">
                    Thank you for reaching out. HAHIRWA Raissa will get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#040814]/70 border border-blue-500/15 focus:border-cyan-400 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-600 outline-none transition-all shadow-inner focus:shadow-cyan-400/5"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#040814]/70 border border-blue-500/15 focus:border-cyan-400 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-600 outline-none transition-all shadow-inner focus:shadow-cyan-400/5"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full bg-[#040814]/70 border border-blue-500/15 focus:border-cyan-400 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-600 outline-none transition-all resize-none shadow-inner focus:shadow-cyan-400/5"
                      placeholder="Hi Raissa, I'd love to connect regarding..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:opacity-55 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/20 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <Send size={16} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
