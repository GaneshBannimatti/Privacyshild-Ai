import React from 'react';
import { FaLock } from 'react-icons/fa';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Features', href: '#features' },
  { name: 'Workflow', href: '#workflow' },
  { name: 'Dashboard', href: '#dashboard' },
  { name: 'Security', href: '#security' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/40 backdrop-blur-md"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-2xl font-bold text-white">PrivacyShield AI</div>
      <ul className="hidden space-x-6 md:flex text-white">
        {navLinks.map((link) => (
          <li key={link.name}>
            <a href={link.href} className="hover:text-electric-blue transition-colors">
              {link.name}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#demo"
        className="hidden md:inline-block bg-electric-blue text-black font-medium px-4 py-2 rounded hover:bg-cyan transition"
      >
        Try Demo
      </a>
      <button className="md:hidden text-white">
        <FaLock size={24} />
      </button>
    </motion.nav>
  );
};
