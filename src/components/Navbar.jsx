import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#skills',   label: 'Skills'      },
  { href: '#work',     label: 'Experience'  },
  { href: '#projects', label: 'Systems'     },
  { href: '#contact',  label: 'Contact'     },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-4 z-50 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          className={`${open ? 'rounded-[24px]' : 'rounded-full'} border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-xl shadow-[0_24px_60px_-30px_rgba(15,23,42,0.8)] transition-all duration-200`}
        >
          {/* Always-visible row */}
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-xs font-semibold uppercase tracking-[0.35em] text-white/90">
                VD
              </span>
              <span className="hidden sm:inline text-sm font-semibold uppercase tracking-[0.25em] text-white">
                Vatsal Doshi
              </span>
            </div>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-2">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  className="inline-flex rounded-full bg-black/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/85 transition hover:bg-white/20"
                >
                  {l.label}
                </a>
              ))}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(o => !o)}
              aria-label="Toggle menu"
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white transition hover:bg-white/20"
            >
              {open ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>

          {/* Mobile dropdown */}
          {open && (
            <div className="md:hidden mt-3 flex flex-col gap-1.5 border-t border-white/10 pt-3">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-black/80 px-4 py-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-white/85 transition hover:bg-white/20"
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
