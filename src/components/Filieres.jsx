import { Clock, Award, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const filieres = [
  {
    emoji: '⚡',
    gradient: 'from-amber-400 to-orange-500',
    ring: 'ring-amber-100',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    titre: 'Électricité Générale',
    duree: '24 mois',
    specialites: ['Électricité bâtiment & industrielle', 'Installations photovoltaïques', 'Réseaux électriques'],
  },
  {
    emoji: '❄️',
    gradient: 'from-cyan-400 to-blue-500',
    ring: 'ring-cyan-100',
    bg: 'bg-cyan-50',
    text: 'text-cyan-700',
    titre: 'Froid & Climatisation',
    duree: '24 mois',
    specialites: ['Climatisation bâtiment', 'Chambres froides', 'Maintenance groupes froids'],
  },
  {
    emoji: '🔧',
    gradient: 'from-emerald-400 to-teal-500',
    ring: 'ring-emerald-100',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    titre: 'Plomberie Générale',
    duree: '24 mois',
    specialites: ['Plomberie sanitaire & industrielle', 'Piscines & châteaux d\'eau', 'Réseaux d\'eau potable'],
  },
  {
    emoji: '🏗️',
    gradient: 'from-stone-400 to-red-500',
    ring: 'ring-stone-100',
    bg: 'bg-stone-50',
    text: 'text-stone-700',
    titre: 'Génie Civil',
    sub: 'Maçonnerie & Carrelage',
    duree: '24 mois',
    specialites: ['Maçonnerie gros œuvre', 'Pose de carrelage', 'Béton armé & finitions'],
  },
  {
    emoji: '🎨',
    gradient: 'from-pink-400 to-rose-500',
    ring: 'ring-pink-100',
    bg: 'bg-pink-50',
    text: 'text-pink-700',
    titre: 'Peinture & Décoration',
    duree: '24 mois',
    specialites: ['Peinture intérieure/extérieure', 'Revêtements & enduits', 'Décoration d\'intérieur'],
  },
  {
    emoji: '💻',
    gradient: 'from-violet-500 to-purple-600',
    ring: 'ring-violet-100',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    titre: 'Informatique',
    sub: 'Secrétariat & Graphisme',
    duree: '12 mois',
    highlight: true,
    specialites: ['Word · Excel · PowerPoint · Publisher', 'Photoshop · InDesign · Graphisme', 'Secrétariat bureautique'],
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
      {/* Top band */}
      <div className={`bg-gradient-to-br ${f.gradient} px-6 py-5 relative`}>
        <span className="text-4xl">{f.emoji}</span>
        {f.highlight && (
          <span className="absolute top-3 right-3 bg-white/25 text-white text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full">
            12 mois
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-black text-[#0A2558] text-base leading-tight">
          {f.titre}
        </h3>
        {f.sub && <p className="text-slate-400 text-xs mt-0.5">{f.sub}</p>}

        <div className="flex items-center gap-1.5 mt-3 mb-4">
          <Clock size={12} className="text-[#F97316]" />
          <span className="text-xs text-slate-500 font-medium">
            Durée : <strong className="text-slate-700">{f.duree}</strong>
          </span>
        </div>

        <ul className="space-y-2 flex-1">
          {f.specialites.map(s => (
            <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
              <span className="text-[#F97316] font-black mt-0.5">›</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className={`mt-5 flex items-center gap-2 ${f.bg} ${f.ring} ring-1 rounded-xl px-3 py-2`}>
          <Award size={12} className={f.text} />
          <span className={`text-xs font-semibold ${f.text}`}>CQM · CQP · AFFP</span>
        </div>
      </div>
    </div>
  );
}

export default function Filieres() {
  const [refTitle, visTitle] = useInView();
  const [refCTA, visCTA]     = useInView();

  return (
    <section id="filieres" className="section-pad bg-[#F8F9FC]">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Formations</p>
          <h2 className="title">
            6 filières pour construire<br />
            ton <span>avenir</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Toutes les filières bâtiment délivrent les diplômes d'État CQM et CQP,
            reconnus par le Ministère du Bénin.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filieres.map((f, i) => (
            <FilierCard key={f.titre} f={f} delay={i * 70} />
          ))}
        </div>

        {/* CTA */}
        <div
          ref={refCTA}
          className={`mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 reveal ${visCTA ? 'visible' : ''}`}
        >
          <p className="text-slate-500 text-sm">Inscriptions ouvertes — prochaine session disponible</p>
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
