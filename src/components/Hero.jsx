import { useEffect, useState } from 'react';
import { ArrowRight, Award, Users, BookOpen, MapPin } from 'lucide-react';
import logoImg from '../assets/logo.png';

const stats = [
  { value: '200+', label: 'Apprenants formés',   icon: Users },
  { value: '6',    label: 'Filières certifiantes', icon: BookOpen },
  { value: '2 ans', label: 'Formation bâtiment',  icon: Award },
  { value: 'Ouédo', label: 'Abomey-Calavi, Bénin', icon: MapPin },
];

/* Chaque entrée : [mot affiché, article à utiliser devant] */
const metiers = [
  { mot: 'l\'Électricité',   article: 'de' },
  { mot: 'la Plomberie',     article: 'de' },
  { mot: 'la Maçonnerie',    article: 'de' },
  { mot: 'la Peinture',      article: 'de' },
  { mot: 'l\'Informatique',  article: 'de' },
  { mot: 'la Climatisation', article: 'de' },
];

export default function Hero() {
  const [idx, setIdx]   = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % metiers.length);
        setFade(true);
      }, 300);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A2558] via-[#061840] to-[#0d1f3c]" />
      <div className="absolute top-0 right-0 w-[650px] h-[650px] rounded-full bg-[#F97316]/6 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-500/8 blur-[80px] pointer-events-none" />
      <div className="absolute top-24 right-16 w-80 h-80 rounded-full border border-white/4 animate-spin-slow pointer-events-none hidden xl:block" style={{ borderStyle: 'dashed' }} />
      <div className="absolute top-32 right-24 w-64 h-64 rounded-full border border-[#F97316]/8 animate-spin-slow pointer-events-none hidden xl:block" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="wrap relative z-10 pt-28 pb-20">
        <div className="grid lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-16 items-center">

          {/* ── Gauche ── */}
          <div>
            {/* Badge agrément complet */}
            <div
              className="inline-flex items-center gap-2 bg-white/8 border border-white/12 text-orange-200 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8"
              style={{ animation: 'fadeInUp 0.6s ease both' }}
            >
              <Award size={11} />
              Agréé MESTFP · N°&nbsp;042/MESTFP/DC/SGM/DIPIQ/DESTFP/DPAF/SGSI/SA/028SGG23
            </div>

            {/* Titre */}
            <h1
              className="text-white font-black leading-[1.08] mb-5"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', letterSpacing: '-0.03em', animation: 'fadeInUp 0.7s ease 0.1s both' }}
            >
              Votre avenir commence<br />
              par les métiers{' '}
              <span
                className="text-[#F97316]"
                style={{ transition: 'opacity 0.3s ease', opacity: fade ? 1 : 0, display: 'inline-block', minWidth: '240px' }}
              >
                {metiers[idx].mot}
              </span>
            </h1>

            <p
              className="text-white/65 leading-relaxed mb-3"
              style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)', animation: 'fadeInUp 0.7s ease 0.2s both', maxWidth: '520px' }}
            >
              Centre de Formation Professionnelle à Abomey‑Calavi, Bénin.
              Spécialisé dans les <strong className="text-white">métiers du Bâtiment</strong> et de l'Informatique.
              Diplômes d'État reconnus (CQM &amp; CQP).
            </p>

            {/* Sigles expliqués */}
            <p
              className="text-white/40 text-xs mb-8 leading-relaxed"
              style={{ animation: 'fadeInUp 0.7s ease 0.22s both', maxWidth: '480px' }}
            >
              CQM = Certificat de Qualification aux Métiers · CQP = Certificat de Qualification Professionnelle · AFFP = Attestation de Fin de Formation Professionnelle
            </p>

            <p className="text-orange-300 font-semibold italic text-base mb-10" style={{ animation: 'fadeInUp 0.7s ease 0.25s both' }}>
              « Demain s'invente avec Nous »
            </p>

            <div className="flex flex-wrap gap-3" style={{ animation: 'fadeInUp 0.7s ease 0.3s both' }}>
              <button onClick={() => scrollTo('#filieres')} className="btn btn-primary">
                Découvrir nos formations
                <ArrowRight size={15} />
              </button>
              <button onClick={() => scrollTo('#contact')} className="btn btn-outline-white">
                S'inscrire
              </button>
            </div>
          </div>

          {/* ── Droite — logo ── */}
          <div className="hidden lg:block" style={{ animation: 'fadeInUp 0.8s ease 0.4s both, float 4s ease-in-out 1.2s infinite' }}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-[#F97316]/15 blur-3xl" />
              <div className="relative bg-white/8 backdrop-blur-sm border border-white/12 rounded-3xl overflow-hidden shadow-2xl p-6 flex flex-col items-center gap-4">
                <div className="w-60 h-60 rounded-full overflow-hidden bg-white shadow-xl ring-4 ring-[#F97316]/30">
                  <img src={logoImg} alt="Logo ALCILE SERVICE FORMATION" className="w-full h-full object-cover" />
                </div>
                <div className="w-full bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 text-center">
                  <p className="font-black text-[#0A2558] text-sm leading-tight">ALCILE SERVICE FORMATION</p>
                  <p className="text-[#F97316] text-xs font-semibold mt-0.5">Centre de formation agréé · Ouédo, Abomey-Calavi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3" style={{ animation: 'fadeInUp 0.8s ease 0.5s both' }}>
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4 bg-white/6 border border-white/8 rounded-2xl px-5 py-4 hover:bg-white/10 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#F97316]/15 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-[#F97316]" />
              </div>
              <div>
                <p className="text-white font-black text-xl leading-none">{value}</p>
                <p className="text-white/50 text-xs mt-1 leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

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
