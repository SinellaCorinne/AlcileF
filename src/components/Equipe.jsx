import { useInView } from '../hooks/useInView';

const direction = [
  {
    nom: 'Alfred Gontrand AZA',
    poste: 'Directeur Fondateur',
    sub: 'Électricien de profession',
    initiale: 'A',
    gradient: 'from-[#0A2558] to-[#163070]',
  },
  {
    nom: 'Bénédicte HOUENOU',
    poste: 'Directrice des Études',
    sub: 'Pédagogie & Formation',
    initiale: 'B',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    nom: 'Daniel Victor AZAH',
    poste: 'Dir. Technique — Électricité',
    sub: 'Responsable filière électricité',
    initiale: 'DV',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    nom: 'Daniel Hector AZAH',
    poste: 'Dir. Technique — Plomberie & Froid',
    sub: 'Responsable filières plomberie & froid',
    initiale: 'DH',
    gradient: 'from-emerald-500 to-teal-600',
  },
];

const admin = [
  { nom: 'Annette BESSANH',      poste: 'Secrétaire administrative', emoji: '📋' },
  { nom: 'Donatien AMOUSSOU',    poste: 'Surveillant général',       emoji: '👁' },
  { nom: 'Samuel BOTON',         poste: 'Comptable',                 emoji: '📊' },
  { nom: 'Charlotte DJITRINOU',  poste: 'Magasinière',               emoji: '📦' },
  { nom: 'Abariki HAMA',         poste: 'Gardien',                   emoji: '🔐' },
];

const formateurs = [
  { nom: 'Didier Isaac AZOKLI',         metier: 'Électricité', emoji: '⚡', color: 'text-amber-600 bg-amber-50' },
  { nom: 'Donald Mahugnon ZEVOUNOU',    metier: 'Électricité', emoji: '⚡', color: 'text-amber-600 bg-amber-50' },
  { nom: 'Sylvain TSHINYAMA KOBONGO',   metier: 'Électricité', emoji: '⚡', color: 'text-amber-600 bg-amber-50' },
  { nom: 'Narcisse HOUESSINON',         metier: 'Froid & Clim', emoji: '❄️', color: 'text-cyan-600 bg-cyan-50' },
  { nom: 'Hermann DJITRINOU',           metier: 'Froid & Clim', emoji: '❄️', color: 'text-cyan-600 bg-cyan-50' },
  { nom: 'Casimir AMOUZOUN',            metier: 'Froid & Clim', emoji: '❄️', color: 'text-cyan-600 bg-cyan-50' },
  { nom: 'Landry EGLOUI',               metier: 'Plomberie',    emoji: '🔧', color: 'text-emerald-600 bg-emerald-50' },
  { nom: 'Rodrigue C. A. S. ADJOU',     metier: 'Plomberie',    emoji: '🔧', color: 'text-emerald-600 bg-emerald-50' },
  { nom: 'Annick OBA',                  metier: 'Plomberie',    emoji: '🔧', color: 'text-emerald-600 bg-emerald-50' },
];

function PersonRow({ nom, poste, emoji }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} flex items-center gap-4 bg-white border border-slate-100 rounded-2xl px-5 py-4 hover:shadow-md hover:-translate-y-0.5 transition-all`}
    >
      <div className="w-10 h-10 rounded-full bg-[#0A2558]/8 flex items-center justify-center text-base shrink-0">
        {emoji || nom.charAt(0)}
      </div>
      <div>
        <p className="font-semibold text-[#0A2558] text-sm">{nom}</p>
        <p className="text-slate-400 text-xs">{poste}</p>
      </div>
    </div>
  );
}

export default function Equipe() {
  const [refTitle, visTitle] = useInView();
  const [refDir, visDir]     = useInView();
  const [refFmt, visFmt]     = useInView();

  return (
    <section id="equipe" className="section-pad bg-[#F8F9FC]">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Notre équipe</p>
          <h2 className="title">
            Des experts à votre <span>service</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Une équipe pluridisciplinaire de professionnels expérimentés issus du terrain.
          </p>
        </div>

        {/* Direction */}
        <h3 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-5">Direction</h3>
        <div
          ref={refDir}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14 stagger ${visDir ? '' : ''}`}
        >
          {direction.map((p, i) => {
            const [ref, vis] = useInView();
            return (
              <div
                key={p.nom}
                ref={ref}
                className={`card reveal-scale ${vis ? 'visible' : ''} text-center overflow-hidden`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`bg-gradient-to-br ${p.gradient} h-24 flex items-center justify-center`}>
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-white font-black text-2xl">{p.initiale}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-bold text-[#0A2558] text-sm leading-tight">{p.nom}</p>
                  <p className="text-[#F97316] text-xs font-semibold mt-1">{p.poste}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{p.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Administration */}
          <div>
            <h3 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-4">Administration</h3>
            <div className="space-y-2.5">
              {admin.map(p => (
                <PersonRow key={p.nom} {...p} />
              ))}
            </div>
          </div>

          {/* Formateurs */}
          <div>
            <h3 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-4">Corps enseignant</h3>
            <div
              ref={refFmt}
              className="space-y-2.5"
            >
              {formateurs.map((p, i) => {
                const [ref, vis] = useInView();
                return (
                  <div
                    key={p.nom}
                    ref={ref}
                    className={`reveal ${vis ? 'visible' : ''} flex items-center gap-4 bg-white border border-slate-100 rounded-2xl px-5 py-3.5 hover:shadow-md hover:-translate-y-0.5 transition-all`}
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <div className={`w-9 h-9 rounded-xl ${p.color} flex items-center justify-center text-sm font-bold shrink-0`}>
                      {p.emoji}
                    </div>
                    <div>
                      <p className="font-semibold text-[#0A2558] text-sm">{p.nom}</p>
                      <p className="text-slate-400 text-xs">{p.metier}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
