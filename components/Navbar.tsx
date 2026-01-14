
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAcademyOpen, setIsAcademyOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { 
      name: 'Academy', 
      path: '/academy',
      dropdown: [
        { name: 'Academy Hub', path: '/academy' },
        { name: 'Course Structure', path: '/academy/course-structure' },
        { name: 'Pricing & Plans', path: '/academy/pricing' },
        { name: 'Enroll Now', path: '/academy/enroll' },
      ]
    },
    { name: 'Services', path: '/services' },
    { name: 'Hire Talent', path: '/hire-talent' },
    { name: 'Resources', path: '/resources' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setIsAcademyOpen(false);
  }, [location]);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-black text-navy tracking-tight flex items-center">
              <span className="text-gold mr-1">PROYAL</span> CONCEPT
            </Link>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div key={link.path} className="relative group">
                {link.dropdown ? (
                  <div className="flex items-center">
                    <Link
                      to={link.path}
                      className={`px-4 py-2 text-sm font-semibold transition-colors hover:text-gold flex items-center ${
                        isActive(link.path) ? 'text-gold' : 'text-slate-600'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="ml-1 w-4 h-4" />
                    </Link>
                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-slate-100 shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left -translate-y-2 group-hover:translate-y-0">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-gold font-medium"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`px-4 py-2 text-sm font-semibold transition-colors hover:text-gold ${
                      isActive(link.path) ? 'text-gold' : 'text-slate-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <Link
              to="/academy/enroll"
              className="ml-4 bg-navy text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-navy/10 flex items-center"
            >
              Get Started <ChevronRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-navy p-2 rounded-lg hover:bg-slate-50 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`xl:hidden fixed inset-0 top-20 bg-white z-40 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="px-4 py-6 space-y-2 overflow-y-auto max-h-[calc(100vh-80px)]">
          {navLinks.map((link) => (
            <div key={link.path}>
              {link.dropdown ? (
                <div>
                  <button
                    onClick={() => setIsAcademyOpen(!isAcademyOpen)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-lg font-bold ${
                      isActive(link.path) ? 'text-gold bg-slate-50' : 'text-slate-700'
                    }`}
                  >
                    {link.name}
                    <ChevronDown className={`w-5 h-5 transform transition-transform ${isAcademyOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isAcademyOpen && (
                    <div className="ml-4 mt-2 space-y-1 border-l-2 border-slate-100 pl-4">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          onClick={() => setIsOpen(false)}
                          className="block px-4 py-3 text-base text-slate-500 font-medium"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-lg font-bold ${
                    isActive(link.path) ? 'text-gold bg-slate-50' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
          <div className="pt-6">
            <Link
              to="/academy/enroll"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-navy text-white px-6 py-4 rounded-2xl text-lg font-black shadow-xl"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
