
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-bold text-white flex items-center">
              <span className="text-gold mr-1">PROYAL</span> CONCEPT
            </Link>
            <p className="text-sm leading-relaxed">
              Equipping individuals and organizations with practical digital skills and reliable remote support solutions. Building digital bridges to global opportunities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/academy" className="hover:text-gold transition-colors">Virtual Assistant Academy</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Our Services</Link></li>
              <li><Link to="/hire-talent" className="hover:text-gold transition-colors">Hire Talent</Link></li>
              <li><Link to="/resources" className="hover:text-gold transition-colors">Free Resources</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Latest News</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-gold mr-3 flex-shrink-0" />
                <span>hello@proyalconcept.com</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-gold mr-3 flex-shrink-0" />
                <span>+234 (0) 800 PROYAL</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-gold mr-3 flex-shrink-0" />
                <span>Lagos, Nigeria | Global (Remote)</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Newsletter</h3>
            <p className="text-sm mb-4">Stay updated with digital trends and training alerts.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-slate-800 border-none rounded px-4 py-2 text-white text-sm focus:ring-2 focus:ring-gold"
              />
              <button className="bg-gold text-navy font-bold py-2 rounded text-sm hover:bg-opacity-90 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} PROYAL CONCEPT. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
