import { useEffect, useState } from 'react';
import { ArrowRight, Award, Users, BookOpen, MapPin, Phone } from 'lucide-react';
import logoFormation from '../assets/logo.png';
import logoBtp from '../assets/logo_btp.jpeg';

const stats = [
  { value: '150+',  label: 'Apprenants formés',    icon: Users },
  { value: '7',     label: 'Filières certifiantes', icon: BookOpen },
  { value: '2 ans', label: 'Formation bâtiment',    icon: Award },
  { value: 'Bénin', label: 'Abomey-Calavi',         icon: MapPin },
];

/* Filières complètes avec article grammatical correct */
const filieres = [
  { texte: 'Plomberie Générale',          article: 'la' },
  { texte: 'Électricité Générale',        article: "l'" },
  { texte: 'Peinture & Décoration',       article: 'la' },
  { texte: 'Froid & Climatisation',       article: 'le' },
  { texte: 'Maçonnerie & Carrelage',      article: 'la' },
  { texte: 'Menuiserie Bois & Aluminium', article: 'la' },
  { texte: 'Informatique',                article: "l'" },
];

export default function Hero() {
  const [idx, setIdx]     = useState(0);
  const [fade, setFade]   = useState(true);
  const [phase, setPhase] = useState('visible'); // 'visible' | 'out' | 'in'

  useEffect(() => {
    const timer = setInterval(() => {
      // Phase 1 : glissement vers le haut + fondu sortie
      setPhase('out');
      setTimeout(() => {
        setIdx(i => (i + 1) % filieres.length);
        setPhase('in');
        // Phase 2 : glissement depuis le bas + fondu entrée
        setTimeout(() => setPhase('visible'), 50);
      }, 400);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  const slideStyle = {
    display: 'inline-block',
    transition: 'opacity 0.4s ease, transform 0.4s ease',
    opacity:   phase === 'out' ? 0 : 1,
    transform: phase === 'out'
      ? 'translateY(-16px)'
      : phase === 'in'
        ? 'translateY(16px)'
        : 'translateY(0)',
  };

  const { texte, article } = filieres[idx];

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Arrière-plan ── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A2558] via-[#061840] to-[#0d1f3c]" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#F97316]/6 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-blue-500/8 blur-[60px] pointer-events-none" />
      <div className="absolute top-24 right-16 w-72 h-72 rounded-full border border-white/4 animate-spin-slow pointer-events-none hidden xl:block" style={{ borderStyle: 'dashed' }} />
      <div className="absolute top-32 right-24 w-56 h-56 rounded-full border border-[#F97316]/8 animate-spin-slow pointer-events-none hidden xl:block" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* ── Contenu ── */}
      <div className="wrap relative z-10" style={{ paddingTop: 'clamp(6rem, 12vw, 8rem)', paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>

        <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_460px] gap-10 xl:gap-16 items-center">

          {/* Colonne gauche */}
          <div style={{ animation: 'fadeInUp 0.7s ease both' }}>

            {/* Badge agrément */}
            <div
              className="inline-flex items-center gap-2 bg-white/8 border border-white/12 text-orange-200 font-semibold uppercase tracking-widest rounded-full mb-6 px-3 py-2"
              style={{ fontSize: 'clamp(0.58rem, 1.1vw, 0.7rem)' }}
            >
              <Award size={10} className="shrink-0" />
              <span className="sm:hidden">Agréé Ministère du Bénin · 2023</span>
              <span className="hidden sm:inline">Agréé MESTFP · N° 042/MESTFP/DC/SGM/DIPIQ/DESTFP/DPAF/SGSI/SA/028SGG23</span>
            </div>

            {/* ── Titre avec filière animée ── */}
            <h1
              className="text-white font-black mb-5"
              style={{
                fontSize: 'clamp(1.8rem, 5vw, 3.6rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                animation: 'fadeInUp 0.7s ease 0.1s both',
              }}
            >
              Votre avenir commence<br className="hidden sm:block" />{' '}
              dans les métiers de{' '}
              {/* Zone de hauteur fixe pour éviter le saut de layout */}
              <span
                className="relative inline-block overflow-hidden align-bottom"
                style={{ minWidth: 'min(100%, 320px)' }}
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="text-[#F97316] font-black" style={slideStyle}>
                  {texte}
                </span>
              </span>
            </h1>

            {/* Puces filières — toutes listées visuellement */}
            <div
              className="flex flex-wrap gap-2 mb-5"
              style={{ animation: 'fadeInUp 0.7s ease 0.15s both' }}
            >
              {filieres.map((f, i) => (
                <span
                  key={f.texte}
                  className="text-xs font-semibold px-3 py-1 rounded-full border transition-all duration-300"
                  style={{
                    color:            i === idx ? '#F97316' : 'rgba(255,255,255,0.5)',
                    borderColor:      i === idx ? '#F97316' : 'rgba(255,255,255,0.15)',
                    background:       i === idx ? 'rgba(249,115,22,0.12)' : 'transparent',
                    transform:        i === idx ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  {f.texte}
                </span>
              ))}
            </div>

            {/* Sous-titre */}
            <p
              className="text-white/70 leading-relaxed mb-3"
              style={{
                fontSize: 'clamp(0.88rem, 1.5vw, 1.02rem)',
                animation: 'fadeInUp 0.7s ease 0.2s both',
                maxWidth: '500px',
              }}
            >
              Centre de Formation Professionnelle à Abomey‑Calavi, Bénin.
              Spécialisé dans les <strong className="text-white">métiers du Bâtiment</strong> et de l'Informatique.
              Diplômes d'État reconnus — <span className="text-orange-300">CQM &amp; CQP</span>.
            </p>

            {/* Sigles */}
            <p
              className="text-white/35 leading-relaxed mb-5"
              style={{
                fontSize: 'clamp(0.62rem, 1vw, 0.72rem)',
                animation: 'fadeInUp 0.7s ease 0.22s both',
                maxWidth: '480px',
              }}
            >
              CQM = Certificat de Qualification aux Métiers &nbsp;·&nbsp;
              CQP = Certificat de Qualification Professionnelle &nbsp;·&nbsp;
              AFFP = Attestation de Fin de Formation Professionnelle
            </p>

            {/* Contact rapide avec +229 visible */}
            <div
              className="flex flex-wrap items-center gap-3 mb-6"
              style={{ animation: 'fadeInUp 0.7s ease 0.24s both' }}
            >
              <a
                href="tel:+22901974629​05"
                className="inline-flex items-center gap-2 bg-white/8 border border-white/15 text-white/80 hover:text-white hover:bg-white/12 transition-all rounded-xl px-4 py-2 text-sm font-semibold"
              >
                <Phone size={13} className="text-[#F97316]" />
                +229 01 97 46 29 05
              </a>
              <span className="text-white/30 text-xs hidden sm:block">· Béninois &amp; Étrangers acceptés</span>
            </div>

            <p
              className="text-orange-300 font-semibold italic mb-7"
              style={{ fontSize: 'clamp(0.82rem, 1.3vw, 0.95rem)', animation: 'fadeInUp 0.7s ease 0.25s both' }}
            >
              « Demain s'invente avec Nous »
            </p>

            {/* Boutons */}
            <div
              className="flex flex-wrap gap-3"
              style={{ animation: 'fadeInUp 0.7s ease 0.3s both' }}
            >
              <button onClick={() => scrollTo('#filieres')} className="btn btn-primary">
                Nos formations
                <ArrowRight size={15} />
              </button>
              <button onClick={() => scrollTo('#contact')} className="btn btn-outline-white">
                S'inscrire
              </button>
            </div>
          </div>

          {/* Colonne droite — logo (desktop) */}
          <div
            className="hidden lg:flex justify-center"
            style={{ animation: 'fadeInUp 0.8s ease 0.4s both, float 4s ease-in-out 1.2s infinite' }}
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-6 rounded-3xl bg-[#F97316]/15 blur-3xl" />
              <div className="relative bg-white/8 backdrop-blur-sm border border-white/12 rounded-3xl shadow-2xl p-6 flex flex-col items-center gap-4">
                {/* Deux logos côte à côte */}
                <div className="flex items-center gap-3 w-full justify-center">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden bg-white shadow-lg ring-2 ring-[#F97316]/30 shrink-0">
                    <img src={logoBtp} alt="Logo ALCILE SERVICE BTP" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-px h-20 rounded-full bg-white/20" />
                  <div className="w-32 h-32 rounded-2xl overflow-hidden bg-white shadow-lg ring-2 ring-white/20 shrink-0">
                    <img src={logoFormation} alt="Logo ALCILE SERVICE FORMATION" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="w-full bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 text-center">
                  <p className="font-black text-[#0A2558] text-xs leading-tight">ALCILE SERVICE BTP &amp; FORMATION</p>
                  <p className="text-[#F97316] text-[11px] font-semibold mt-0.5">Centre agréé · Ouédo, Abomey-Calavi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats ── */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
          style={{
            marginTop: 'clamp(3rem, 6vw, 5rem)',
            animation: 'fadeInUp 0.8s ease 0.5s both',
          }}
        >
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-white/6 border border-white/8 rounded-2xl hover:bg-white/10 transition-all"
              style={{ padding: 'clamp(0.75rem, 2vw, 1.1rem) clamp(0.75rem, 2.5vw, 1.25rem)' }}
            >
              <div className="w-9 h-9 rounded-xl bg-[#F97316]/15 flex items-center justify-center shrink-0">
                <Icon size={16} className="text-[#F97316]" />
              </div>
              <div className="min-w-0">
                <p className="text-white font-black leading-none" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)' }}>
                  {value}
                </p>
                <p className="text-white/50 leading-tight mt-0.5" style={{ fontSize: 'clamp(0.6rem, 1vw, 0.72rem)' }}>
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vague */}
      <div className="wave-bottom">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,10 1440,40 L1440,70 L0,70 Z" />
        </svg>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
