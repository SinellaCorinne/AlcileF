import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { FILIERES_COURTES } from '../lib/filieres';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const navLinks = [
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

const filieres = FILIERES_COURTES;

export default function Footer() {
  const nav = href => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer>
      {/* CTA bar */}
      <div className="bg-[#F97316]">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <p className="font-black text-white text-xl leading-tight">
              Prêt à vous former ?
            </p>
            <p className="text-white/75 text-sm mt-0.5">
              Les inscriptions sont ouvertes. Rejoignez-nous dès maintenant.
            </p>
          </div>
          <a
            href="tel:+22901974629​05"
            className="shrink-0 inline-flex items-center gap-2 bg-white text-[#F97316] font-black px-6 py-3.5 rounded-xl hover:bg-orange-50 transition-colors shadow-lg text-sm"
          >
            <Phone size={15} />
            Appelez maintenant
          </a>
        </div>
      </div>

      {/* Main */}
      <div className="bg-[#061840]">
        <div className="wrap py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-14 h-14 rounded-xl bg-white overflow-hidden shrink-0 shadow-sm">
                  <img src={logoImg} alt="Logo ALCILE SERVICE FORMATION" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-black text-white text-sm">ALCILE SERVICE</p>
                  <p className="text-orange-300 text-xs font-semibold tracking-widest">FORMATION</p>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Centre de Formation Professionnelle des Métiers du Bâtiment
                et de l'Informatique. Agréé par le Ministère du Bénin.
              </p>
              <p className="text-orange-200 italic text-sm font-semibold mb-5">
                « Demain s'invente avec Nous »
              </p>
              {/* Réseaux sociaux */}
              <div className="flex items-center gap-3">
                <a href="https://www.facebook.com/alcileserviceformation" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-blue-600 flex items-center justify-center text-white/60 hover:text-white transition-all"
                  aria-label="Facebook">
                  <FacebookIcon />
                </a>
                <a href="https://wa.me/22901974629​05" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#25D366] flex items-center justify-center text-white/60 hover:text-white transition-all"
                  aria-label="WhatsApp">
                  <WhatsAppIcon />
                </a>
                <a href="mailto:alcileservicebtp06@gmail.com"
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#F97316] flex items-center justify-center text-white/60 hover:text-white transition-all"
                  aria-label="Email">
                  <Mail size={16} />
                </a>
              </div>
            </div>

            {/* Nav */}
            <div>
              <h4 className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-5">
                Navigation
              </h4>
              <ul className="space-y-3">
                {navLinks.map(l => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={e => { e.preventDefault(); nav(l.href); }}
                      className="text-white/75 hover:text-white text-sm transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filières */}
            <div>
              <h4 className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-5">
                Filières
              </h4>
              <ul className="space-y-3">
                {filieres.map(f => (
                  <li key={f}>
                    <a
                      href="#filieres"
                      onClick={e => { e.preventDefault(); nav('#filieres'); }}
                      className="text-white/75 hover:text-white text-sm transition-colors"
                    >
                      {f}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-5">
                Contact
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone size={14} className="text-[#F97316] mt-0.5 shrink-0" />
                  <div>
                    <a href="tel:+22901974629​05" className="block text-white/75 hover:text-white text-sm transition-colors">
                      +229 01 97 46 29 05
                    </a>
                    <a href="tel:+2290195959825" className="block text-white/75 hover:text-white text-sm transition-colors">
                      +229 01 95 95 98 25
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={14} className="text-[#F97316] mt-0.5 shrink-0" />
                  <a
                    href="mailto:alcileservicebtp06@gmail.com"
                    className="text-white/75 hover:text-white text-sm transition-colors break-all"
                  >
                    alcileservicebtp06@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={14} className="text-[#F97316] mt-0.5 shrink-0" />
                  <p className="text-white/75 text-sm leading-relaxed">
                    Abomey-Calavi / Ouédo<br />
                    Cité Boni Yayi, Villa 69 L 4<br />
                    Bénin
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6">
          <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/50 text-xs text-center">
              © {new Date().getFullYear()} ALCILE SERVICE FORMATION · Filiale de ALCILE SERVICE BTP
              (RCCM n° RB/COT/09 A-6803)
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#F97316] flex items-center justify-center text-white transition-all shrink-0"
              aria-label="Retour en haut"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
