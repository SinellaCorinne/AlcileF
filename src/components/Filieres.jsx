import { Zap, Thermometer, Wrench, HardHat, Paintbrush, Monitor, Hammer, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

/* Calcule automatiquement la prochaine rentrée :
   - Avant/pendant le 4 janvier     → affiche "4 Janvier <année>"
   - Du 5 janvier au 31 août        → affiche "Septembre <même année>"
   - Du 1er septembre au 31 décembre → affiche "Janvier <année+1>"        */
function prochaineRentree() {
  const now     = new Date();
  const year    = now.getFullYear();
  const janDate = new Date(year, 0, 4);  // 4 janvier
  const sepDate = new Date(year, 8, 1);  // 1er septembre

  if (now <= janDate) {
    return { label: `4 Janvier ${year}`, urgence: true };
  } else if (now < sepDate) {
    return { label: `Septembre ${year}`, urgence: false };
  } else {
    return { label: `Janvier ${year + 1}`, urgence: false };
  }
}

const filieres = [
  {
    Icon: Zap,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    ring: 'ring-amber-100',
    gradient: 'from-amber-400 to-orange-500',
    titre: 'Électricité Générale',
    duree: '24 mois',
    specialites: ['Électricité bâtiment & industrielle', 'Installations photovoltaïques', 'Construction de réseaux MT/BT'],
  },
  {
    Icon: Thermometer,
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    ring: 'ring-cyan-100',
    gradient: 'from-cyan-400 to-blue-500',
    titre: 'Froid & Climatisation',
    duree: '24 mois',
    specialites: ['Climatisation bâtiment & splits', 'Chambres froides', 'Maintenance groupes froids'],
  },
  {
    Icon: Wrench,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    ring: 'ring-emerald-100',
    gradient: 'from-emerald-400 to-teal-500',
    titre: 'Plomberie Générale',
    duree: '24 mois',
    specialites: ['Plomberie sanitaire & industrielle', "Piscines & châteaux d'eau", "Réseaux d'eau potable"],
  },
  {
    Icon: HardHat,
    color: 'text-stone-600',
    bg: 'bg-stone-50',
    ring: 'ring-stone-100',
    gradient: 'from-stone-400 to-red-500',
    titre: 'Génie Civil',
    sub: 'Maçonnerie & Carrelage',
    duree: '24 mois',
    specialites: ['Maçonnerie gros œuvre & béton armé', 'Pose de carrelage & revêtements', 'Lecture de plans & métrés'],
  },
  {
    Icon: Paintbrush,
    color: 'text-pink-600',
    bg: 'bg-pink-50',
    ring: 'ring-pink-100',
    gradient: 'from-pink-400 to-rose-500',
    titre: 'Peinture & Décoration',
    duree: '24 mois',
    specialites: ["Peinture intérieure & extérieure", 'Enduits, textures & revêtements', "Décoration d'intérieur"],
  },
  {
    Icon: Hammer,
    color: 'text-orange-700',
    bg: 'bg-orange-50',
    ring: 'ring-orange-100',
    gradient: 'from-orange-400 to-amber-600',
    titre: 'Menuiserie',
    sub: 'Bois & Aluminium',
    duree: '24 mois',
    specialites: ['Fabrication de portes & fenêtres', 'Menuiserie bois : meubles & charpente', 'Menuiserie aluminium : facades & vérandas'],
  },
  {
    Icon: Monitor,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    ring: 'ring-violet-100',
    gradient: 'from-violet-500 to-purple-600',
    titre: 'Informatique',
    sub: 'Secrétariat & Graphisme',
    duree: '12 mois',
    highlight: true,
    specialites: ['Word · Excel · PowerPoint · Publisher', 'Photoshop · InDesign · Graphisme', 'Secrétariat bureautique','Intelligence Artificielle'],
  },
];

function FilierCard({ f, delay }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`card reveal-scale ${visible ? 'visible' : ''} flex flex-col h-full`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Top */}
      <div className={`bg-gradient-to-br ${f.gradient} px-6 py-5 flex items-center justify-between`}>
        <f.Icon size={32} className="text-white" />
        {f.highlight
          ? <span className="bg-white/25 text-white text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full">12 mois</span>
          : <span className="bg-white/15 text-white text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full">24 mois</span>
        }
      </div>

      {/* Corps */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-black text-[#0A2558] text-base leading-tight">{f.titre}</h3>
        {f.sub && <p className="text-slate-400 text-xs mt-0.5">{f.sub}</p>}

        <ul className="mt-4 space-y-2 flex-1">
          {f.specialites.map(s => (
            <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
              <span className="text-[#F97316] font-black mt-0.5 shrink-0">›</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>

        <div className={`mt-5 flex items-center gap-2 ${f.bg} ring-1 ${f.ring} rounded-xl px-3 py-2`}>
          <f.Icon size={12} className={f.color} />
          <span className={`text-xs font-semibold ${f.color}`}>CQM · CQP · AFFP</span>
        </div>
      </div>
    </div>
  );
}

export default function Filieres() {
  const [refTitle, visTitle] = useInView();
  const [refCTA,   visCTA]   = useInView();

  return (
    <section id="filieres" className="section-pad bg-[#F8F9FC]">
      <div className="wrap">

        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Formations</p>
          <h2 className="title">
            7 filières pour construire<br />votre <span>avenir</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Spécialisés dans les <strong>métiers du Bâtiment</strong> — notre cœur de métier —
            et l'Informatique. Toutes les filières bâtiment délivrent les diplômes d'État
            CQM et CQP reconnus par le Ministère du Bénin.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filieres.map((f, i) => (
            <FilierCard key={f.titre} f={f} delay={i * 70} />
          ))}
        </div>

        <div ref={refCTA} className={`mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 reveal ${visCTA ? 'visible' : ''}`}>
          {/* Prochaine rentrée — calculée automatiquement */}
          {(() => {
            const { label, urgence } = prochaineRentree();
            return (
              <div className={`border rounded-2xl px-6 py-4 text-center ${urgence ? 'bg-orange-50 border-orange-300' : 'bg-white border-orange-200'}`}>
                <p className="text-xs text-slate-400 uppercase tracking-wide font-bold mb-1">
                  Prochaine rentrée
                </p>
                <p className={`font-black text-lg ${urgence ? 'text-[#F97316]' : 'text-[#0A2558]'}`}>
                  {label}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {urgence ? '🔴 Inscriptions en cours !' : 'Inscriptions ouvertes dès maintenant'}
                </p>
              </div>
            );
          })()}
          <button
            onClick={() => document.querySelector('#tarifs')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn btn-primary"
          >
            Voir les tarifs
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
