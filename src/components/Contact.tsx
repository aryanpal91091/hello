import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane, FaPhone, FaDownload } from 'react-icons/fa';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-grid-cyber">
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-accent-neon/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Success Toast */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 glassmorphism px-6 py-4 rounded-xl border border-emerald-500/30 flex items-center space-x-3 shadow-[0_4px_20px_rgba(16,185,129,0.2)]"
          >
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div className="text-sm font-semibold text-emerald-400 font-orbitron">
              Message Transmitted Successfully!
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            Connect With Me
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Details Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="glassmorphism p-8 rounded-2xl border border-white/5 space-y-8 flex-grow">
              <h3 className="text-2xl font-bold font-orbitron text-slate-200 light:text-slate-800">
                Contact Details
              </h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-center space-x-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900/50 light:bg-slate-200/50 border border-slate-700/30 light:border-slate-300/30 text-accent-blue group-hover:scale-110 transition-transform">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 font-orbitron uppercase tracking-wider">Email</span>
                    <a href="mailto:palaryan7546@gmail.com" className="text-slate-300 light:text-slate-700 text-sm sm:text-base hover:text-accent-blue transition-colors">
                      palaryan7546@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900/50 light:bg-slate-200/50 border border-slate-700/30 light:border-slate-300/30 text-accent-purple group-hover:scale-110 transition-transform">
                    <FaPhone size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 font-orbitron uppercase tracking-wider">Phone</span>
                    <a href="tel:+919109163433" className="text-slate-300 light:text-slate-700 text-sm sm:text-base hover:text-accent-blue transition-colors">
                      +91 9109163433
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center space-x-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900/50 light:bg-slate-200/50 border border-slate-700/30 light:border-slate-300/30 text-accent-neon group-hover:scale-110 transition-transform">
                    <FaLinkedin size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 font-orbitron uppercase tracking-wider">LinkedIn</span>
                    <a href="https://linkedin.com/in/aryan-pal" target="_blank" rel="noreferrer" className="text-slate-300 light:text-slate-700 text-sm sm:text-base hover:text-accent-blue transition-colors">
                      linkedin.com/in/aryan-pal
                    </a>
                  </div>
                </div>

                {/* GitHub */}
                <div className="flex items-center space-x-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900/50 light:bg-slate-200/50 border border-slate-700/30 light:border-slate-300/30 text-slate-300 group-hover:scale-110 transition-transform">
                    <FaGithub size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 font-orbitron uppercase tracking-wider">GitHub</span>
                    <a href="https://github.com/aryan-pal" target="_blank" rel="noreferrer" className="text-slate-300 light:text-slate-700 text-sm sm:text-base hover:text-accent-blue transition-colors">
                      github.com/aryan-pal
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900/50 light:bg-slate-200/50 border border-slate-700/30 light:border-slate-300/30 text-accent-blue group-hover:scale-110 transition-transform">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 font-orbitron uppercase tracking-wider">Location</span>
                    <span className="text-slate-300 light:text-slate-700 text-sm sm:text-base">
                      Dewas, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Download Resume in Sidebar */}
              <div className="pt-6 border-t border-slate-800/30 light:border-slate-300/30">
                <a
                  href="/aryan_pal_resume.pdf"
                  download="Aryan_Pal_Resume.pdf"
                  target="_blank"
                  className="w-full py-3.5 glassmorphism font-orbitron font-bold text-xs tracking-wider uppercase border border-white/5 hover:border-accent-blue/30 text-slate-300 light:text-slate-700 hover:text-accent-blue rounded-lg transition-all flex items-center justify-center space-x-2"
                >
                  <FaDownload size={12} />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glassmorphism p-8 rounded-2xl border border-white/5 space-y-6 glow-card-purple">
              <h3 className="text-2xl font-bold font-orbitron text-slate-200 light:text-slate-800">
                Send a Message
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold font-orbitron text-slate-400 light:text-slate-600 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-slate-900/60 light:bg-slate-200/50 border border-slate-700/50 light:border-slate-300/50 text-slate-200 light:text-slate-800 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors text-sm font-outfit"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold font-orbitron text-slate-400 light:text-slate-600 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-slate-900/60 light:bg-slate-200/50 border border-slate-700/50 light:border-slate-300/50 text-slate-200 light:text-slate-800 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors text-sm font-outfit"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-semibold font-orbitron text-slate-400 light:text-slate-600 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/60 light:bg-slate-200/50 border border-slate-700/50 light:border-slate-300/50 text-slate-200 light:text-slate-800 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors text-sm font-outfit"
                  placeholder="Enter message subject"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-semibold font-orbitron text-slate-400 light:text-slate-600 uppercase tracking-wider">
                  Message Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/60 light:bg-slate-200/50 border border-slate-700/50 light:border-slate-300/50 text-slate-200 light:text-slate-800 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors text-sm resize-none font-outfit"
                  placeholder="Type your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3.5 bg-gradient-to-r from-accent-blue to-accent-purple text-dark-bg font-orbitron font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:hover:shadow-none transition-all flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-dark-bg border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Transmit Message</span>
                    <FaPaperPlane size={12} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
