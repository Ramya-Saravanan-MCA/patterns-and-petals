"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, Images, Wrench, User, Mail, Briefcase } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll-aware navbar state
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Gallery", href: "/gallery", icon: Images },
    { name: "Services", href: "/services", icon: Briefcase },
    { name: "About", href: "/about", icon: User },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-deep-brown/5 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/images/logo/p_p_logo.jpeg"
            alt="Patterns & Petals"
            width={180}
            height={70}
            priority
            className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative flex items-center gap-2 text-deep-brown font-medium tracking-wide text-[15px] transition-colors duration-300 hover:text-gold group"
            >
              <link.icon size={18} strokeWidth={2} className="transition-transform duration-300 group-hover:scale-110" />
              <span>{link.name}</span>
              {/* Minimalist Dot Indicator */}
              <span className="absolute -bottom-1 left-1/2 w-1 h-1 bg-gold rounded-full opacity-0 transition-all duration-300 group-hover:opacity-100 -translate-x-1/2 translate-y-2 group-hover:translate-y-0" />
            </Link>
          ))}
        </nav>

        {/* Book Now Button (Desktop) */}
        <div className="hidden md:block">
          <button className="px-5 py-2.5 rounded-lg text-white font-semibold tracking-wide text-[14px] bg-deep-brown hover:bg-gold transition-colors duration-300">
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-deep-brown hover:bg-black/5 rounded-lg transition-colors duration-300"
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isMobileMenuOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-b border-deep-brown/5 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-deep-brown font-medium tracking-wide text-lg hover:text-gold transition-colors duration-300"
                >
                  <link.icon size={20} strokeWidth={2} />
                  <span>{link.name}</span>
                </Link>
              ))}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 w-full py-3 rounded-lg text-white font-semibold tracking-wide bg-deep-brown hover:bg-gold transition-colors duration-300"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}