import { useInView } from '../hooks/useInView';

const direction = [
  {
    nom: 'Alfred Gontrand AZA',
    poste: 'Directeur Fondateur',
    sub: 'Électricien de profession',
    initiales: 'AG',
    accent: '#0A2558',
    accentLight: '#e8eef8',
    gradient: 'linear-gradient(135deg, #0A2558 0%, #163070 100%)',
  },
  {
    nom: 'Bénédicte HOUENOU',
    poste: 'Directrice des Études',
    sub: 'Pédagogie & Formation',
    initiales: 'BH',
    accent: '#db2777',
    accentLight: '#fce7f3',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
  },
  {
    nom: 'Daniel Victor AZAH',
    poste: 'Directeur Technique',
    sub: 'Filière Électricité',
    initiales: 'DV',
    accent: '#d97706',
    accentLight: '#fef3c7',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  },
  {
    nom: 'Daniel Hector AZAH',
    poste: 'Directeur Technique',
    sub: 'Plomberie & Froid',
    initiales: 'DH',
    accent: '#059669',
    accentLight: '#d1fae5',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
];

const admin = [
  { nom: 'Annette BESSANH',      poste: 'Secrétaire administrative', initiales: 'AB', color: '#6366f1' },
  { nom: 'Donatien AMOUSSOU',    poste: 'Surveillant général',       initiales: 'DA', color: '#0A2558' },
  { nom: 'Samuel BOTON',         poste: 'Comptable',                 initiales: 'SB', color: '#0891b2' },
  { nom: 'Charlotte DJITRINOU',  poste: 'Magasinière',               initiales: 'CD', color: '#7c3aed' },
  { nom: 'Abariki HAMA',         poste: 'Gardien',                   initiales: 'AH', color: '#374151' },
];

const formateurs = [
  { nom: 'Didier Isaac AZOKLI',       metier: 'Électricité',  color: '#d97706', bg: '#fef3c7' },
  { nom: 'Donald M. ZEVOUNOU',        metier: 'Électricité',  color: '#d97706', bg: '#fef3c7' },
  { nom: 'Sylvain T. KOBONGO',        metier: 'Électricité',  color: '#d97706', bg: '#fef3c7' },
  { nom: 'Narcisse HOUESSINON',       metier: 'Froid & Clim', color: '#0891b2', bg: '#e0f2fe' },
  { nom: 'Hermann DJITRINOU',         metier: 'Froid & Clim', color: '#0891b2', bg: '#e0f2fe' },
  { nom: 'Casimir AMOUZOUN',          metier: 'Froid & Clim', color: '#0891b2', bg: '#e0f2fe' },
  { nom: 'Landry EGLOUI',             metier: 'Plomberie',    color: '#059669', bg: '#d1fae5' },
  { nom: 'Rodrigue C. A. S. ADJOU',   metier: 'Plomberie',    color: '#059669', bg: '#d1fae5' },
  { nom: 'Annick OBA',                metier: 'Plomberie',    color: '#059669', bg: '#d1fae5' },
];

/* Carte direction — style magazine avec grande initiale */
function DirectionCard({ p, delay }) {
  const [ref, vis] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal-scale ${vis ? 'visible' : ''} group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Bande colorée haute */}
      <div
        className="h-28 relative overflow-hidden"
        style={{ background: p.gradient }}
      >
        {/* Cercle décoratif */}
        <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
        <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-white/8" />
      </div>

      {/* Avatar chevauchant */}
      <div className="flex justify-center" style={{ marginTop: '-2.75rem' }}>
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg ring-4 ring-white font-black text-white text-xl"
          style={{ background: p.gradient }}
        >
          {p.initiales}
        </div>
      </div>

      {/* Contenu */}
      <div className="px-5 pb-6 pt-3 text-center">
        <p className="font-black text-[#0A2558] text-sm leading-tight mt-1">{p.nom}</p>
        <span
          className="inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full"
          style={{ color: p.accent, background: p.accentLight }}
        >
          {p.poste}
        </span>
        <p className="text-slate-400 text-xs mt-2">{p.sub}</p>
      </div>
    </div>
  );
}

export default function Equipe() {
  const [refTitle, visTitle] = useInView();
  const [refAdmin, visAdmin] = useInView();
  const [refFmt,   visFmt]   = useInView();

  return (
    <section id="equipe" className="section-pad" style={{ background: '#f8f9fc' }}>
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-16 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Notre équipe</p>
          <h2 className="title">
            Les visages derrière <span>ALCILE</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Des professionnels du terrain, formateurs et gestionnaires,
            tous engagés pour votre réussite.
          </p>
        </div>

        {/* ── Direction ── */}
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">Direction</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {direction.map((p, i) => (
            <DirectionCard key={p.nom} p={p} delay={i * 80} />
          ))}
        </div>

        {/* ── Admin + Formateurs ── */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Administration */}
          <div ref={refAdmin}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 rounded-full bg-[#F97316]" />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Administration</p>
            </div>
            <div className="space-y-3">
              {admin.map((p, i) => (
                <div
                  key={p.nom}
                  className={`reveal ${visAdmin ? 'visible' : ''} flex items-center gap-4 bg-white rounded-2xl px-5 py-4 border border-slate-100 hover:shadow-md hover:border-slate-200 hover:-translate-y-0.5 transition-all`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-black shrink-0"
                    style={{ background: p.color }}
                  >
                    {p.initiales}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0A2558] text-sm">{p.nom}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{p.poste}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formateurs */}
          <div ref={refFmt}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 rounded-full bg-[#0A2558]" />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Corps enseignant</p>
            </div>
            <div className="space-y-3">
              {formateurs.map((p, i) => (
                <div
                  key={p.nom}
                  className={`reveal ${visFmt ? 'visible' : ''} flex items-center gap-4 bg-white rounded-2xl px-5 py-3.5 border border-slate-100 hover:shadow-md hover:border-slate-200 hover:-translate-y-0.5 transition-all`}
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black shrink-0"
                    style={{ color: p.color, background: p.bg }}
                  >
                    {p.nom.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#0A2558] text-sm truncate">{p.nom}</p>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full inline-block mt-0.5"
                      style={{ color: p.color, background: p.bg }}
                    >
                      {p.metier}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
