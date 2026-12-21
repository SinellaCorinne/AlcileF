import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, Award } from 'lucide-react';
import { useInView } from '../hooks/useInView';

/* Vrais diplômés CQP session Nov 2025 — ALCILE SERVICE FORMATION */
const temoignages = [
  {
    nom: 'ADJAFON Fiacre',
    metier: 'Plombier qualifié',
    filiere: 'Plomberie · CQP Nov. 2025',
    texte: "Grâce à ALCILE, j'ai obtenu mon CQP de Plombier. La formation pratique sur chantier m'a vraiment préparé au terrain. Aujourd'hui je travaille dans une entreprise à Cotonou.",
    initiale: 'A',
    color: 'bg-emerald-500',
  },
  {
    nom: 'ALI Sylvia Ahouéfa',
    metier: 'Plombière qualifiée',
    filiere: 'Plomberie · CQP Nov. 2025',
    texte: "En tant que femme dans la plomberie, j'ai été très bien accueillie au centre. La réduction pour les filles m'a aidée. Aujourd'hui j'ai mon CQP et je suis fière de mon parcours.",
    initiale: 'S',
    color: 'bg-pink-500',
  },
  {
    nom: 'ADJIKOU Boris',
    metier: 'Électricien bâtiment',
    filiere: 'Électricité Bâtiment · CQP Nov. 2025',
    texte: "La formation en électricité bâtiment est excellente. 70 % de pratique sur de vrais chantiers, c'est ce qui fait la différence. J'ai eu mon CQP au premier passage.",
    initiale: 'B',
    color: 'bg-amber-500',
  },
  {
    nom: 'AMOUSSOU Christ-ivane',
    metier: 'Électricien qualifié',
    filiere: 'Électricité Bâtiment · CQP Nov. 2025',
    texte: "ALCILE m'a donné les bases solides pour réussir dans l'électricité. Les formateurs sont des professionnels du terrain, pas seulement des théoriciens.",
    initiale: 'C',
    color: 'bg-yellow-500',
  },
  {
    nom: 'ADANDE Dossou Carlos',
    metier: 'Spécialiste Froid & Climatisation',
    filiere: 'Froid & Climatisation · CQP Nov. 2025',
    texte: "Le centre m'a formé sur du vrai matériel : splits, chambres froides, groupes froids. J'ai obtenu mon CQP et travaille maintenant pour une société de climatisation.",
    initiale: 'D',
    color: 'bg-cyan-500',
  },
  {
    nom: 'KOUTON Prince Lewis',
    metier: 'Spécialiste Froid & Climatisation',
    filiere: 'Froid & Climatisation · CQP Nov. 2025',
    texte: "Je recommande ALCILE à tous. L'encadrement est sérieux, les stages en entreprise sont vraiment utiles et le diplôme CQP est reconnu. Un vrai tremplin professionnel.",
    initiale: 'P',
    color: 'bg-blue-500',
  },
  {
    nom: 'MENSAH Mardochée Kolawolé',
    metier: 'Plombier qualifié',
    filiere: 'Plomberie · CQP Nov. 2025',
    texte: "Deux ans de formation intense mais très enrichissants. Le centre m'a aussi aidé à créer mon auto-entreprise après le diplôme. Demain s'invente vraiment avec ALCILE.",
    initiale: 'M',
    color: 'bg-violet-500',
  },
  {
    nom: 'ATODJI Roméo Patrick',
    metier: 'Électricien bâtiment',
    filiere: 'Électricité Bâtiment · CQP Nov. 2025',
    texte: "Je venais de Bohicon sans qualification. Après 2 ans à ALCILE, j'ai mon CQP d'électricien et je travaille sur des chantiers de grande envergure. Merci au centre.",
    initiale: 'R',
    color: 'bg-orange-500',
  },
];

export default function Temoignages() {
  const [index, setIndex]    = useState(0);
  const [anim, setAnim]      = useState(true);
  const [refTitle, visTitle] = useInView();
  const len = temoignages.length;

  const go = (dir) => {
    setAnim(false);
    setTimeout(() => {
      setIndex(i => (i + dir + len) % len);
      setAnim(true);
    }, 200);
  };

  useEffect(() => {
    const t = setInterval(() => go(1), 5500);
    return () => clearInterval(t);
  }, []);

  const cards = [
    temoignages[index % len],
    temoignages[(index + 1) % len],
    temoignages[(index + 2) % len],
  ];

  return (
    <section id="temoignages" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#061840] via-[#0A2558] to-[#163070]" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#F97316]/8 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-blue-400/8 blur-[60px] pointer-events-none" />

      <div className="wrap relative z-10">

        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow" style={{ color: '#fed7aa' }}>Témoignages</p>
          <h2 className="font-black text-white" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', letterSpacing: '-0.02em' }}>
            Nos <span style={{ color: '#F97316' }}>diplômés CQP</span> témoignent
          </h2>
          <p className="text-white/50 mt-4 text-sm max-w-md mx-auto flex items-center justify-center gap-2">
            <Award size={14} className="text-[#F97316]" />
            Vrais diplômés — Session CQP Novembre 2025
          </p>
        </div>

        {/* Cards */}
        <div className={`grid md:grid-cols-3 gap-5 mb-10 transition-opacity duration-200 ${anim ? 'opacity-100' : 'opacity-0'}`}>
          {cards.map((t, i) => (
            <div
              key={t.nom + i}
              className={`bg-white/6 border border-white/8 rounded-3xl p-6 flex flex-col transition-all duration-300 ${i > 0 ? 'hidden md:flex opacity-70' : ''}`}
            >
              <Quote size={22} className="text-[#F97316] mb-4" />
              <p className="text-white/75 text-sm leading-[1.8] flex-1 italic">"{t.texte}"</p>
              <div className="flex gap-0.5 mt-5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={11} className="fill-[#F97316] text-[#F97316]" />
                ))}
              </div>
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
          <button onClick={() => go(-1)} className="w-11 h-11 rounded-full bg-white/8 border border-white/10 hover:bg-white/15 flex items-center justify-center text-white transition-all" aria-label="Précédent">
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {temoignages.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`rounded-full transition-all duration-300 ${i === index ? 'w-7 h-2.5 bg-[#F97316]' : 'w-2.5 h-2.5 bg-white/25 hover:bg-white/50'}`}
                aria-label={`Témoignage ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} className="w-11 h-11 rounded-full bg-white/8 border border-white/10 hover:bg-white/15 flex items-center justify-center text-white transition-all" aria-label="Suivant">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
