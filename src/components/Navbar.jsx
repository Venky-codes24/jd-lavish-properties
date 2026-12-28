import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { LUXURY_EASE } from './Reveal';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Properties', to: '/properties' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isLightBanner = location.pathname !== '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleEnquireClick = () => {
    setMobileOpen(false);
    navigate('/contact', {
      state: {
        interest: 'General Luxury Property Enquiry',
        scrollToForm: true,
        requestKey: Date.now(),
      },
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-luxury ${
          scrolled
            ? 'bg-[#211A14]/95 border-b border-[#C8A070]/25 py-3.5 shadow-[0_10px_30px_-15px_rgba(33,26,20,0.45)]'
            : isLightBanner
              ? 'bg-[#FAF7F3]/95 border-b border-[#C8A070]/35 py-4 md:py-5 shadow-[0_8px_24px_-16px_rgba(33,26,20,0.14)]'
              : 'bg-transparent border-b border-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between gap-6">
          <Link
            to="/"
            className="focus:outline-none"
            aria-label="JD Lavish Properties Home"
          >
            <BrandLogo variant={isLightBanner ? 'dark' : 'light'} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative py-1 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? isLightBanner
                        ? 'text-[#211A14] font-semibold'
                        : 'text-[#C8A070] font-medium'
                      : isLightBanner
                        ? 'text-[#211A14]/80 hover:text-[#C8A070]'
                        : 'text-[#FAF7F3]/90 hover:text-[#C8A070]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute left-0 bottom-0 h-px bg-[#C8A070] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleEnquireClick}
              className="rounded-full px-6 py-3 bg-[#C8A070] text-[#211A14] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors duration-300"
            >
              Enquire Now
            </motion.button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden p-2 transition-colors ${
              isLightBanner
                ? 'text-[#211A14] hover:text-[#C8A070]'
                : 'text-[#FAF7F3] hover:text-[#C8A070]'
            }`}
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#211A14]/70 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#211A14] border-l border-[#C8A070]/25 p-8 text-[#FAF7F3]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#C8A070]/20 pb-6">
                  <BrandLogo variant="light" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-2 text-[#FAF7F3]/80 hover:text-[#C8A070] transition-colors"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <nav className="mt-10 flex flex-col gap-5">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.05,
                        duration: 0.4,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block font-serif text-3xl transition-colors ${
                            isActive
                              ? 'text-[#C8A070]'
                              : 'text-[#FAF7F3] hover:text-[#C8A070]'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="border-t border-[#C8A070]/20 pt-6">
                <button
                  type="button"
                  onClick={handleEnquireClick}
                  className="w-full rounded-full py-3.5 bg-[#C8A070] text-[#211A14] text-xs font-semibold uppercase tracking-[0.22em] hover:bg-[#FAF7F3] transition-colors"
                >
                  Enquire Now
                </button>
                <p className="mt-4 text-xs text-[#E8DCCF]/70 tracking-wide">
                  Private advisory &amp; bespoke property consultations.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
