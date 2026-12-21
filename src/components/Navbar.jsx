import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import logoImg from '../assets/logo.png';

const links = [
  { href: '#accueil',      label: 'Accueil' },
  { href: '#actualites',   label: 'Actualités' },
  { href: '#filieres',     label: 'Filières' },
  { href: '#tarifs',       label: 'Tarifs' },
  { href: '#distinctions', label: 'Distinctions' },
  { href: '#partenaires',  label: 'Partenaires' },
  { href: '#galerie',      label: 'Galerie' },
  { href: '#faq',          label: 'FAQ' },
  { href: '#contact',      label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState('#accueil');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Active section detection */
  useEffect(() => {
    const ids = links.map(l => l.href.slice(1));
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { threshold: 0.4 }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const nav = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-xl shadow-[0_1px_24px_rgba(10,37,88,0.08)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="wrap flex items-center justify-between">
          {/* Logo */}
          <a
            href="#accueil"
            onClick={e => { e.preventDefault(); nav('#accueil'); }}
            className="flex items-center gap-3 group"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 overflow-hidden ${
                scrolled ? 'bg-white ring-1 ring-slate-100 shadow-sm' : 'bg-white/15 ring-1 ring-white/30'
              }`}
            >
              <img src={logoImg} alt="ALCILE SERVICE FORMATION" className="w-full h-full object-cover" />
            </div>
            <div className="leading-none">
              <p className={`font-black text-[13px] tracking-wide transition-colors ${
                scrolled ? 'text-[#0A2558]' : 'text-white'
              }`}>
                ALCILE SERVICE
              </p>
              <p className={`text-[11px] font-semibold tracking-widest transition-colors ${
                scrolled ? 'text-[#F97316]' : 'text-orange-200'
              }`}>
                FORMATION
              </p>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={e => { e.preventDefault(); nav(l.href); }}
                className={`relative px-3.5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  active === l.href
                    ? scrolled
                      ? 'text-[#F97316]'
                      : 'text-white'
                    : scrolled
                      ? 'text-slate-600 hover:text-[#0A2558]'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[#F97316]" />
                )}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="tel:+22901974629​05"
            className={`hidden lg:flex btn text-sm transition-all duration-300 ${
              scrolled
                ? 'btn-primary py-2.5 px-5'
                : 'btn-outline-white py-2.5 px-5'
            }`}
          >
            <Phone size={14} />
            +229 01 97 46 29 05
          </a>

          {/* Burger */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-[#0A2558] hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Fermer' : 'Menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          open ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        {/* Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <span className="font-black text-[#0A2558] text-sm">ALCILE SERVICE FORMATION</span>
            <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
              <X size={18} className="text-slate-500" />
            </button>
          </div>
          <nav className="p-4 flex flex-col gap-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={e => { e.preventDefault(); nav(l.href); }}
                className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  active === l.href
                    ? 'bg-[#0A2558] text-white'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0A2558]'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="p-4 border-t border-slate-100 mt-auto">
            <a href="tel:+22901974629​05" className="btn btn-primary w-full justify-center">
              <Phone size={14} /> +229 01 97 46 29 05
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
