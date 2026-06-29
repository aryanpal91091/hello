import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaTimes, FaSearchPlus } from 'react-icons/fa';
import certIeee from '../assets/cert_ieee.png';
import certScholars from '../assets/cert_scholars.png';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  id: string;
  image: string;
  url: string;
}

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const certifications: Certification[] = [
    {
      title: 'Keynote: Bio-Inspired Circuits and Systems',
      issuer: 'IEEE Educational Activities',
      date: '5 May 2026',
      id: 'IEEE-PDH-17827',
      image: certIeee,
      url: '#'
    },
    {
      title: 'Powering the Future: Innovations in Modern Power Systems',
      issuer: 'Scholars Colab & IEEE PES-IAS Delhi Section',
      date: 'February 21st, 2026',
      id: 'SCS2102202623',
      image: certScholars,
      url: '#'
    }
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-orbitron text-gradient-purple-blue inline-block">
            Certifications
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-2" />
          <p className="text-slate-400 light:text-slate-600 mt-4 max-w-xl mx-auto font-light text-sm">
            Review verified professional development credentials and webinar certifications. Click any certificate to expand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glassmorphism rounded-2xl border border-white/5 overflow-hidden flex flex-col hover:border-accent-blue/35 hover:shadow-[0_10px_25px_rgba(0,242,254,0.08)] transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedCert(cert)}
            >
              {/* Thumbnail Container */}
              <div className="h-64 bg-slate-950 flex items-center justify-center overflow-hidden relative">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#030014]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-3 rounded-full bg-[#030014]/80 text-accent-blue border border-accent-blue/30 backdrop-blur-sm shadow-[0_0_15px_rgba(0,242,254,0.3)]">
                    <FaSearchPlus size={18} />
                  </span>
                </div>
              </div>

              {/* Text Description Box */}
              <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold font-orbitron text-slate-200 light:text-slate-800 leading-snug group-hover:text-accent-blue transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-accent-purple font-orbitron">
                    {cert.issuer}
                  </p>
                </div>
                
                <div className="flex justify-between items-center text-xs text-slate-400 light:text-slate-500 font-light pt-2 border-t border-slate-800/30 light:border-slate-300/30">
                  <span>Issued: <span className="font-semibold text-slate-300 light:text-slate-700">{cert.date}</span></span>
                  <span className="font-mono">ID: {cert.id}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#030014]/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative max-w-4xl w-full glassmorphism rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-slate-900/60 light:bg-slate-200/60">
                <span className="font-orbitron font-bold text-sm tracking-wide text-gradient-purple-blue">
                  Certificate Details
                </span>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <FaTimes size={18} />
                </button>
              </div>

              {/* Big Image Viewer */}
              <div className="p-4 bg-slate-950 flex justify-center items-center max-h-[70vh] overflow-y-auto">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[60vh] object-contain rounded-lg border border-white/5"
                />
              </div>

              {/* Bottom Metadata details */}
              <div className="p-6 bg-slate-900/40 light:bg-slate-200/40 border-t border-white/5 space-y-2">
                <h4 className="text-lg font-bold font-orbitron text-slate-200 light:text-slate-800">
                  {selectedCert.title}
                </h4>
                <p className="text-sm font-semibold text-accent-blue font-orbitron">
                  {selectedCert.issuer}
                </p>
                <div className="flex justify-between items-center text-xs text-slate-500 font-light pt-2">
                  <span>Issued: {selectedCert.date}</span>
                  <span className="font-mono">ID: {selectedCert.id}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
