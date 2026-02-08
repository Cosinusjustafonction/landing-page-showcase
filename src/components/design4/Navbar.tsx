import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './ui/Button';
import { Menu, X } from 'lucide-react';
export function Navbar() {
  const [, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.9)']
  );
  const navBackdrop = useTransform(
    scrollY,
    [0, 50],
    ['blur(0px)', 'blur(12px)']
  );
  const navBorder = useTransform(
    scrollY,
    [0, 50],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.05)']
  );
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <motion.nav
      style={{
        backgroundColor: navBackground,
        backdropFilter: navBackdrop,
        borderBottom: `1px solid`,
        borderColor: navBorder
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-navy-900 tracking-tight">
              Source<span className="text-[#0EA5E9]">Flow</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-gray-600 hover:text-navy-900 font-medium transition-colors">

              Features
            </a>
            <a
              href="#how-it-works"
              className="text-gray-600 hover:text-navy-900 font-medium transition-colors">

              How it Works
            </a>
            <a
              href="#products"
              className="text-gray-600 hover:text-navy-900 font-medium transition-colors">

              Showcase
            </a>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-navy-900 hover:text-gray-600 focus:outline-none">

              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen &&
      <motion.div
        initial={{
          opacity: 0,
          height: 0
        }}
        animate={{
          opacity: 1,
          height: 'auto'
        }}
        exit={{
          opacity: 0,
          height: 0
        }}
        className="md:hidden bg-white border-b border-gray-100">

          <div className="px-4 pt-2 pb-6 space-y-4">
            <a
            href="#features"
            className="block text-gray-600 hover:text-navy-900 font-medium py-2">

              Features
            </a>
            <a
            href="#how-it-works"
            className="block text-gray-600 hover:text-navy-900 font-medium py-2">

              How it Works
            </a>
            <a
            href="#products"
            className="block text-gray-600 hover:text-navy-900 font-medium py-2">

              Showcase
            </a>
            <Button variant="primary" className="w-full justify-center">
              Get Started
            </Button>
          </div>
        </motion.div>
      }
    </motion.nav>);

}