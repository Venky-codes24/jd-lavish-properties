import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { PROPERTY_CATEGORIES } from '../data/siteData';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Properties', to: '/properties' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/properties?category=${encodeURIComponent(category)}`);
  };

  return (
    <footer className="bg-[#211A14]/95 backdrop-blur-sm text-[#FAF7F3]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block"
              aria-label="JD Lavish Properties"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#E8DCCF]/75 font-light">
              Exceptional properties, bespoke property guidance, and an elevated
              real estate experience tailored to discerning clients.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <Link
                to="/contact"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A070]/35 text-[#C8A070] hover:bg-[#C8A070] hover:text-[#211A14] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A070]/35 text-[#C8A070] hover:bg-[#C8A070] hover:text-[#211A14] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                aria-label="Email JD Lavish Properties"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A070]/35 text-[#C8A070] hover:bg-[#C8A070] hover:text-[#211A14] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A070]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#E8DCCF]/80 hover:text-[#C8A070] transition-colors font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A070]">
              Property Categories
            </h3>
            <ul className="mt-5 space-y-3">
              {PROPERTY_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className="text-sm text-[#E8DCCF]/80 hover:text-[#C8A070] transition-colors font-light text-left"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A070]">
              Contact Office
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#E8DCCF]/80 font-light">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#C8A070] shrink-0 mt-0.5" />
                <span>+1 (000) 000-0000 (Placeholder)</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#C8A070] shrink-0 mt-0.5" />
                <span>enquiries@jdlavishproperties.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C8A070] shrink-0 mt-0.5" />
                <span>Office Address Placeholder, City, Country</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#C8A070]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DCCF]/60">
          <p>
            &copy; {new Date().getFullYear()} JD Lavish Properties. All rights
            reserved.
          </p>
          <p className="tracking-wider uppercase text-[10px] text-[#C8A070]/80">
            Luxury Real Estate &amp; Advisory
          </p>
        </div>
      </div>
    </footer>
  );
}
