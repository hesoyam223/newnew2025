import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img src="/src/assets/0b13b23d-90e3-4318-9d09-25d66b90c7c2.png" alt="H2 Logo" className="h-10" />
          <span className="text-xl font-semibold text-gray-900">H2 Digital Systems</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-black transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-black transition-colors">
            Services
          </button>
          <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-black transition-colors">
            Contact
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Get a Consultation
          </button>
        </nav>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <nav className="px-6 py-4 flex flex-col space-y-4">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-black transition-colors text-left">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-black transition-colors text-left">
              Services
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-black transition-colors text-left">
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors text-center"
            >
              Get a Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
