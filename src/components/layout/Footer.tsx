"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/utils";
import { ArrowUp, Facebook, Phone, Mail, MapPin } from "lucide-react";

// WhatsApp Icon Component
const WhatsAppIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
  </svg>
);

/**
 * Componente Footer moderno con información del sitio
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: WhatsAppIcon, href: "https://wa.me/595981123456", label: "WhatsApp" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  const contactInfo = [
    { icon: Phone, label: "Teléfono", value: "0544-123123" },
    { icon: Mail, label: "Email", value: "info@cooperativa.com.py" },
    { icon: MapPin, label: "Dirección", value: "San Juan Nepomuceno, Paraguay" },
  ];

  // const footerLinks = [
  //   { href: "/", label: "Inicio" },
  //   { href: "/about", label: "Acerca de" },
  //   { href: "/contact", label: "Contacto" },
  //   { href: "/privacy", label: "Privacidad" },
  // ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <defs>
            <pattern id="footer-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#footer-grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            
            {/* Brand Section - Left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center md:items-start space-y-4"
            >
              <div className="flex items-center space-x-3">
                <div className="w-16 h-10 flex items-center justify-center">
                  <Image 
                    src="/images/logo-cooperativa.svg" 
                    alt="Logo Cooperativa"
                    width={64}
                    height={40}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-2xl font-bold">{SITE_CONFIG.name}</h3>
              </div>
              <p className="text-gray-300 text-center md:text-left max-w-sm">
                {SITE_CONFIG.description}
              </p>
            </motion.div>

            {/* Social Links - Center */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-center space-y-4"
            >
              <h4 className="text-lg font-semibold text-white">Síguenos</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href !== "#" ? "_blank" : "_self"}
                    rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                    className={`w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                      social.label === "WhatsApp" 
                        ? "hover:bg-green-500" 
                        : "hover:bg-blue-600"
                    }`}
                    aria-label={social.label}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index, type: "spring" }}
                    whileHover={{ y: -2 }}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Section - Right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col items-center md:items-end space-y-4"
            >
              <h4 className="text-lg font-semibold text-white">Contacto</h4>
              <div className="space-y-3">
                {contactInfo.map((contact, index) => (
                  <motion.div
                    key={contact.label}
                    className="flex items-center space-x-3 text-gray-300"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <contact.icon className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-white">{contact.label}</p>
                      <p>{contact.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
          >
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <span>© {currentYear} {SITE_CONFIG.author}.</span>
            </div>

            {/* Back to top button */}
            <motion.button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-sm text-gray-300 hover:text-green-400 transition-colors group"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Volver arriba</span>
              <ArrowUp className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </div>


    </footer>
  );
}
