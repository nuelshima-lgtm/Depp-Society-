import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NavGroup {
  label: string;
  to: string;
  items: { label: string; to: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Fan Club',
    to: '/fan-club',
    items: [
      { label: 'Fan Club Overview', to: '/fan-club' },
      { label: 'Membership', to: '/membership' },
      { label: 'Fan Registration', to: '/fan-registration' },
      { label: 'Upcoming Events', to: '/upcoming-events' },
      { label: 'News & Updates', to: '/news' },
    ],
  },
  {
    label: 'Meet & Greet',
    to: '/meet-and-greet',
    items: [
      { label: 'Hourly Booking ($346/hr)', to: '/meet-and-greet' },
      { label: 'Special Events', to: '/special-events' },
      { label: 'Christmas 2026 & Campaigns', to: '/campaigns' },
    ],
  },
  {
    label: 'Store',
    to: '/store',
    items: [
      { label: 'All Merchandise', to: '/store' },
      { label: 'Three Hearts Rum', to: '/three-hearts-rum' },
      { label: 'Hollywood Vampires', to: '/hollywood-vampires' },
      { label: 'Jewellery', to: '/jewellery' },
      { label: 'Art Collection', to: '/art-collection' },
    ],
  },
  {
    label: 'Archive',
    to: '/about',
    items: [
      { label: 'About Depp Society', to: '/about' },
      { label: 'Movies & Projects', to: '/projects' },
      { label: 'Gallery', to: '/gallery' },
    ],
  },
  {
    label: 'Support',
    to: '/support',
    items: [
      { label: 'Customer Support', to: '/support' },
      { label: 'My Orders & Records', to: '/orders' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

function DeppSocietyLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="28" height="28" rx="4" stroke="#C6A45C" strokeWidth="1.25" />
        <path
          d="M9 10H14.5C18.09 10 20.5 12.24 20.5 16C20.5 19.76 18.09 22 14.5 22H9V10Z"
          stroke="#C6A45C"
          strokeWidth="1.4"
        />
        <path
          d="M17.5 12.5C18.8 11.4 20.7 11.4 22 12.4C23.1 13.3 23.1 14.9 21.7 15.6L18.5 17C17 17.7 17.1 19.6 18.7 20.4C20.2 21.1 22 20.8 23.2 19.7"
          stroke="#F5EFE6"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F5EFE6]">
        DEPP SOCIETY
      </span>
    </span>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { cartCount, lastAddedNotice, authNotice, clearAuthNotice } = useApp();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F5EFE6]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#C6A45C]/20 bg-[#0B0B0D]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            onClick={() => {
              setOpenDropdown(null);
              setMobileMenuOpen(false);
            }}
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A45C]"
          >
            <DeppSocietyLogo />
          </Link>

          {/* Zone 2: 5 concise single-line text links with clean dropdown portals to all 20 pages */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#D6CEC2]"
          >
            {NAV_GROUPS.map((group) => {
              const isOpen = openDropdown === group.label;
              const isGroupActive =
                location.pathname === group.to ||
                group.items.some((item) => location.pathname === item.to);
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                    className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C6A45C] focus-visible:outline-2 focus-visible:outline-[#C6A45C] ${
                      isGroupActive ? 'text-[#C6A45C]' : ''
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-1 w-60 z-50">
                      <div className="border border-[#C6A45C]/25 bg-[#121216] py-2 shadow-2xl">
                        {group.items.map((item) => (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpenDropdown(null)}
                            className={({ isActive }) =>
                              `block px-4 py-2.5 text-sm whitespace-nowrap transition-colors ${
                                isActive
                                  ? 'bg-[#C6A45C]/15 text-[#C6A45C] font-medium'
                                  : 'text-[#E7DFD3] hover:bg-[#1B1B22] hover:text-[#C6A45C]'
                              }`
                            }
                          >
                            {item.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 border border-[#C6A45C]/50 bg-[#C6A45C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0B0D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D5B777] focus-visible:outline-2 focus-visible:outline-[#F5EFE6]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </Link>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-[#C6A45C]/30 text-[#F5EFE6] hover:border-[#C6A45C]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#C6A45C]/20 bg-[#111115] max-h-[80vh] overflow-y-auto px-5 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm font-semibold text-[#C6A45C]"
                >
                  Home
                </Link>
              </div>
              {NAV_GROUPS.map((group) => (
                <div key={group.label} className="space-y-1.5">
                  <p className="text-xs uppercase tracking-widest text-[#C6A45C] pb-1 border-b border-[#C6A45C]/20">
                    {group.label}
                  </p>
                  {group.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-sm text-[#E7DFD3] hover:text-[#C6A45C]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {authNotice && (
        <div
          role="status"
          className="border-b border-[#C6A45C]/30 bg-[#161311] px-4 sm:px-6 py-3 text-xs text-[#F5EFE6]"
        >
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
            <span>{authNotice}</span>
            <button
              type="button"
              onClick={clearAuthNotice}
              className="text-[#C6A45C] hover:underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Non-intrusive cart confirmation toast */}
      {lastAddedNotice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 border border-[#C6A45C]/50 bg-[#141418] px-5 py-3 text-sm text-[#F5EFE6] shadow-2xl"
        >
          <div className="flex items-center gap-4">
            <span>{lastAddedNotice}</span>
            <Link to="/cart" className="text-xs font-semibold uppercase tracking-wider text-[#C6A45C] underline">
              View Bag
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#C6A45C]/20 bg-[#08080A] text-[#C8C0B4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div className="space-y-4">
              <DeppSocietyLogo />
              <p className="text-xs tracking-[0.2em] uppercase text-[#C6A45C]">
                THE ART • THE LEGACY • THE EXPERIENCE
              </p>
              <p className="text-sm leading-relaxed text-[#A8A095]">
                An independent curated fan engagement community, verified merchandise portal, and event request desk. Depp Society does not falsely claim direct personal celebrity ownership or unverified guarantees.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#F5EFE6] mb-4">Navigation</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-[#C6A45C] transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-[#C6A45C] transition-colors">About</Link></li>
                <li><Link to="/fan-club" className="hover:text-[#C6A45C] transition-colors">Fan Club</Link></li>
                <li><Link to="/membership" className="hover:text-[#C6A45C] transition-colors">Membership</Link></li>
                <li><Link to="/fan-registration" className="hover:text-[#C6A45C] transition-colors">Fan Registration</Link></li>
                <li><Link to="/meet-and-greet" className="hover:text-[#C6A45C] transition-colors">Meet &amp; Greet</Link></li>
                <li><Link to="/special-events" className="hover:text-[#C6A45C] transition-colors">Special Events</Link></li>
                <li><Link to="/campaigns" className="hover:text-[#C6A45C] transition-colors">Seasonal Campaigns</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#F5EFE6] mb-4">Collections &amp; Archive</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/store" className="hover:text-[#C6A45C] transition-colors">Merchandise Store</Link></li>
                <li><Link to="/three-hearts-rum" className="hover:text-[#C6A45C] transition-colors">Three Hearts Rum</Link></li>
                <li><Link to="/hollywood-vampires" className="hover:text-[#C6A45C] transition-colors">Hollywood Vampires</Link></li>
                <li><Link to="/jewellery" className="hover:text-[#C6A45C] transition-colors">Jewellery</Link></li>
                <li><Link to="/art-collection" className="hover:text-[#C6A45C] transition-colors">Art Collection</Link></li>
                <li><Link to="/projects" className="hover:text-[#C6A45C] transition-colors">Movies &amp; Projects</Link></li>
                <li><Link to="/news" className="hover:text-[#C6A45C] transition-colors">News &amp; Updates</Link></li>
                <li><Link to="/upcoming-events" className="hover:text-[#C6A45C] transition-colors">Upcoming Events</Link></li>
                <li><Link to="/gallery" className="hover:text-[#C6A45C] transition-colors">Gallery</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#F5EFE6] mb-4">Legal, Care &amp; Orders</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/support" className="hover:text-[#C6A45C] transition-colors">Customer Support</Link></li>
                <li><Link to="/orders" className="hover:text-[#C6A45C] transition-colors">My Orders</Link></li>
                <li><Link to="/contact" className="hover:text-[#C6A45C] transition-colors">Contact</Link></li>
                <li><Link to="/policy/privacy-policy" className="hover:text-[#C6A45C] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/policy/terms-and-conditions" className="hover:text-[#C6A45C] transition-colors">Terms and Conditions</Link></li>
                <li><Link to="/policy/refund-policy" className="hover:text-[#C6A45C] transition-colors">Refund Policy</Link></li>
                <li><Link to="/policy/shipping-policy" className="hover:text-[#C6A45C] transition-colors">Shipping Policy</Link></li>
                <li><Link to="/policy/membership-terms" className="hover:text-[#C6A45C] transition-colors">Membership Terms</Link></li>
                <li><Link to="/policy/event-booking-terms" className="hover:text-[#C6A45C] transition-colors">Event Booking Terms</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9C9488]">
            <p>© {currentYear} Depp Society. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C6A45C] transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C6A45C] transition-colors"
              >
                YouTube
              </a>
              <a
                href="https://threehearts.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C6A45C] transition-colors"
              >
                Three Hearts Rum
              </a>
              <a
                href="https://store.hollywoodvampires.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C6A45C] transition-colors"
              >
                Hollywood Vampires
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
