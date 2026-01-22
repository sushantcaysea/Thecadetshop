import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-military-forest text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="w-8 h-8 text-military-gold" />
              <div>
                <h3 className="text-lg font-bold">The Cadet Shop</h3>
                <p className="text-sm text-gray-300">Military Excellence Since 1945</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Your trusted source for high-quality military uniforms, tactical gear, and accessories. 
              Serving cadets, police, and security professionals with pride and precision.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-military-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-military-gold transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-military-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link to="/sizing-guide" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Sizing Guide
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Returns Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/category/cadet-uniforms" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Cadet Uniforms
                </Link>
              </li>
              <li>
                <Link to="/category/police-uniforms" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Police Uniforms
                </Link>
              </li>
              <li>
                <Link to="/category/tactical-outerwear" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Tactical Outerwear
                </Link>
              </li>
              <li>
                <Link to="/category/boots-footwear" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Boots & Footwear
                </Link>
              </li>
              <li>
                <Link to="/category/headwear" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Headwear
                </Link>
              </li>
              <li>
                <Link to="/category/clearance" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                  Clearance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-military-gold" />
                <span className="text-gray-300 text-sm">1-800-CADET-SUPPLY</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-military-gold" />
                <span className="text-gray-300 text-sm">info@thecadetshop.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-military-gold mt-0.5" />
                <div className="text-gray-300 text-sm">
                  <p>1234 Military Way</p>
                  <p>Fort Supply, TX 75001</p>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-2">Trust & Security</h5>
              <div className="flex flex-wrap gap-2">
                <span className="bg-military-gold text-military-forest px-2 py-1 rounded text-xs font-medium">
                  🔒 Secure Checkout
                </span>
                <span className="bg-military-gold text-military-forest px-2 py-1 rounded text-xs font-medium">
                  ✓ Verified Sizing
                </span>
                <span className="bg-military-gold text-military-forest px-2 py-1 rounded text-xs font-medium">
                  🚚 Fast Dispatch
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2024 Cadet Supply Depot. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-300 hover:text-military-gold transition-colors text-sm">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;