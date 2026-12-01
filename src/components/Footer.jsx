import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

const navLinks = [
  { href: '#accueil',   label: 'Accueil' },
  { href: '#a-propos',  label: 'À propos' },
  { href: '#filieres',  label: 'Filières' },
  { href: '#tarifs',    label: 'Tarifs' },
  { href: '#galerie',   label: 'Galerie' },
  { href: '#equipe',    label: 'Équipe' },
  { href: '#contact',   label: 'Contact' },
];

const filieres = [
  'Électricité générale',
  'Froid & Climatisation',
  'Plomberie générale',
  'Génie Civil',
  'Peinture & Décoration',
  'Informatique',
];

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
                <div className="w-11 h-11 rounded-xl bg-[#F97316] flex items-center justify-center shrink-0">
                  <span className="text-white font-black text-[10px] leading-none text-center">
                    AS<br />BTP
                  </span>
                </div>
                <div>
                  <p className="font-black text-white text-sm">ALCILE SERVICE</p>
                  <p className="text-orange-300 text-xs font-semibold tracking-widest">FORMATION</p>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed mb-5">
                Centre de Formation Professionnelle des Métiers du Bâtiment
                et de l'Informatique. Agréé par le Ministère du Bénin.
              </p>
              <p className="text-orange-200 italic text-sm font-semibold">
                « Demain s'invente avec Nous »
              </p>
            </div>

            {/* Nav */}
            <div>
              <h4 className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-5">
                Navigation
              </h4>
              <ul className="space-y-3">
                {navLinks.map(l => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={e => { e.preventDefault(); nav(l.href); }}
                      className="text-white/55 hover:text-white text-sm transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filières */}
            <div>
              <h4 className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-5">
                Filières
              </h4>
              <ul className="space-y-3">
                {filieres.map(f => (
                  <li key={f}>
                    <a
                      href="#filieres"
                      onClick={e => { e.preventDefault(); nav('#filieres'); }}
                      className="text-white/55 hover:text-white text-sm transition-colors"
                    >
                      {f}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-5">
                Contact
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone size={14} className="text-[#F97316] mt-0.5 shrink-0" />
                  <div>
                    <a href="tel:+22901974629​05" className="block text-white/55 hover:text-white text-sm transition-colors">
                      +229 01 97 46 29 05
                    </a>
                    <a href="tel:+22901444295​40" className="block text-white/55 hover:text-white text-sm transition-colors">
                      +229 01 44 42 95 40
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={14} className="text-[#F97316] mt-0.5 shrink-0" />
                  <a
                    href="mailto:alcileservicebtp06@gmail.com"
                    className="text-white/55 hover:text-white text-sm transition-colors break-all"
                  >
                    alcileservicebtp06@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={14} className="text-[#F97316] mt-0.5 shrink-0" />
                  <p className="text-white/55 text-sm leading-relaxed">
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
            <p className="text-white/25 text-xs text-center">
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
