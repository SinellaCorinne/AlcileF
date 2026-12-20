import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const temoignages = [
  {
    nom: 'Rodrigue ADJOU',
    metier: 'Plombier indépendant',
    filiere: 'Plomberie générale · Promo 2024',
    texte: "Avant ALCILE, je n'avais aucune qualification. Aujourd'hui, j'ai mon propre atelier de plomberie à Cotonou. Les 70 % de pratique sur chantier m'ont vraiment préparé au terrain.",
    initiale: 'R',
    color: 'bg-green-500',
  },
  {
    nom: 'Fatoumata BELLO',
    metier: 'Technicienne en climatisation',
    filiere: 'Froid & Climatisation · Promo 2024',
    texte: "En tant que femme dans un secteur masculin, j'ai été très bien accueillie. La réduction de 10 % pour les filles est un vrai geste. Aujourd'hui je travaille dans une entreprise de BTP.",
    initiale: 'F',
    color: 'bg-pink-500',
  },
  {
    nom: 'Arnaud KOSSOU',
    metier: 'Électricien bâtiment',
    filiere: 'Électricité générale · Promo 2023',
    texte: "La formation est sérieuse, les formateurs connaissent leur métier. J'ai obtenu mon CQM et intégré une entreprise de BTP dès la fin de ma formation.",
    initiale: 'A',
    color: 'bg-yellow-500',
  },
  {
    nom: 'Serge HOUNKPATIN',
    metier: 'Graphiste freelance',
    filiere: 'Informatique · Promo 2025',
    texte: "La formation Informatique m'a permis d'apprendre Photoshop et InDesign en seulement 12 mois. Maintenant je fais du graphisme en freelance avec plusieurs clients réguliers.",
    initiale: 'S',
    color: 'bg-violet-500',
  },
  {
    nom: 'Colette DOSSOU',
    metier: 'Peintre décoratrice',
    filiere: 'Peinture & Décoration · Promo 2024',
    texte: "Le centre m'a aidée à créer mon entreprise après la formation. L'accompagnement ne s'arrête pas à la remise du diplôme. Je recommande à 100 %.",
    initiale: 'C',
    color: 'bg-rose-500',
  },
  {
    nom: 'Ibrahim MOUSSA',
    metier: 'Maçon qualifié',
    filiere: 'Génie Civil · Promo 2023',
    texte: "Je suis venu du Niger pour cette formation. L'hébergement m'a facilité la vie. Deux ans plus tard, j'ai mon CQM et travaille sur des chantiers importants.",
    initiale: 'I',
    color: 'bg-blue-500',
  },
  {
    nom: 'Prosper ATINDEHOU',
    metier: 'Menuisier aluminium',
    filiere: 'Menuiserie Bois & Aluminium · Promo 2024',
    texte: "La filière menuiserie m'a ouvert des portes incroyables. Je fabrique maintenant des fenêtres et portes aluminium pour des particuliers et des entreprises. Le centre m'a vraiment formé au niveau professionnel.",
    initiale: 'P',
    color: 'bg-orange-500',
  },
];

export default function Temoignages() {
  const [index, setIndex]     = useState(0);
  const [anim, setAnim]       = useState(true);
  const [refTitle, visTitle]  = useInView();
  const len = temoignages.length;

  const go = (dir) => {
    setAnim(false);
    setTimeout(() => {
      setIndex(i => (i + dir + len) % len);
      setAnim(true);
    }, 200);
  };

  /* Auto-advance */
  useEffect(() => {
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, []);

  /* Show 1 on mobile, 3 on desktop */
  const cards = [
    temoignages[index % len],
    temoignages[(index + 1) % len],
    temoignages[(index + 2) % len],
  ];

  return (
    <section id="temoignages" className="section-pad relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#061840] via-[#0A2558] to-[#163070]" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#F97316]/8 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-blue-400/8 blur-[60px] pointer-events-none" />

      <div className="wrap relative z-10">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow" style={{ color: '#fed7aa' }}>
            Témoignages
          </p>
          <h2 className="font-black text-white" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', letterSpacing: '-0.02em' }}>
            Ils ont choisi <span style={{ color: '#F97316' }}>ALCILE</span>
          </h2>
          <p className="text-white/50 mt-4 text-sm max-w-md mx-auto">
            Plus de 200 apprenants formés. Voici leurs parcours.
          </p>
        </div>

        {/* Cards */}
        <div className={`grid md:grid-cols-3 gap-5 mb-10 transition-opacity duration-200 ${anim ? 'opacity-100' : 'opacity-0'}`}>
          {cards.map((t, i) => (
            <div
              key={t.nom + i}
              className={`bg-white/6 border border-white/8 rounded-3xl p-7 flex flex-col transition-all duration-300 ${
                i === 0 ? '' : 'hidden md:flex'
              } ${i > 0 ? 'opacity-70' : ''}`}
            >
              <Quote size={24} className="text-[#F97316] mb-4" />
              <p className="text-white/75 text-sm leading-[1.8] flex-1 italic">
                "{t.texte}"
              </p>
              {/* Stars */}
              <div className="flex gap-0.5 mt-5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={12} className="fill-[#F97316] text-[#F97316]" />
                ))}
              </div>
              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-black text-sm shrink-0`}>
                  {t.initiale}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.nom}</p>
                  <p className="text-white/40 text-xs">{t.metier}</p>
                  <p className="text-orange-300 text-xs">{t.filiere}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5">
          <button
            onClick={() => go(-1)}
            className="w-11 h-11 rounded-full bg-white/8 border border-white/10 hover:bg-white/15 flex items-center justify-center text-white transition-all"
            aria-label="Précédent"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {temoignages.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === index
                    ? 'w-7 h-2.5 bg-[#F97316]'
                    : 'w-2.5 h-2.5 bg-white/25 hover:bg-white/50'
                }`}
                aria-label={`Témoignage ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            className="w-11 h-11 rounded-full bg-white/8 border border-white/10 hover:bg-white/15 flex items-center justify-center text-white transition-all"
            aria-label="Suivant"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
