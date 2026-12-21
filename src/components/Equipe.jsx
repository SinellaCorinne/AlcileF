import { useInView } from '../hooks/useInView';

/* ── Photos administration ── */
import photoDRH        from '../assets/images/photos/DRH.jpeg';
import photoComptable  from '../assets/images/photos/Comptable.jpeg';
import photoSurveillant from '../assets/images/photos/Surveillant_general_du_centre.jpeg';
import photoSecretaire from '../assets/images/photos/secretaire_administrative.jpeg';
import photoDirAZA     from '../assets/images/photos/Directeur AZA.jpeg';
import photoDirEtudes  from '../assets/images/photos/Directrice des etudes.jpeg';
import photoDirHector  from '../assets/images/photos/Daniel Hector AZA.jpeg';
import photoMaraine    from '../assets/images/photos/Maraine.jpeg';
import photoPCA        from '../assets/images/photos/PCA.jpeg';

/* ── Direction (6 membres) ── */
const direction = [
  {
    nom: 'Alfred Gontrand AZA',
    poste: 'Directeur Fondateur',
    sub: 'Électricien de profession',
    initiales: 'AG',
    photo: photoDirAZA,
    accent: '#0A2558',
    accentLight: '#e8eef8',
    gradient: 'linear-gradient(135deg, #0A2558 0%, #163070 100%)',
  },
  {
    nom: 'Lauréat Alcile AZAH',
    poste: "Président du Conseil d'Administration",
    sub: 'Administration générale',
    initiales: 'LA',
    photo: photoPCA,
    accent: '#7c3aed',
    accentLight: '#ede9fe',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)',
  },
  {
    nom: 'Mme Mathilde VIEYRA',
    poste: "Membre du Conseil d'Administration",
    sub: 'Administration',
    initiales: 'MV',
    photo: photoMaraine,
    accent: '#db2777',
    accentLight: '#fce7f3',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
  },
  {
    nom: 'Ghislaine AVOGNON',
    poste: 'Directrice des Études',
    sub: 'Pédagogie & Formation',
    initiales: 'GA',
    photo: photoDirEtudes,
    accent: '#0891b2',
    accentLight: '#e0f2fe',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  },
  {
    nom: 'Daniel Victor AZAH',
    poste: 'Directeur Technique',
    sub: 'Filière Électricité',
    initiales: 'DV',
    photo: null,
    accent: '#d97706',
    accentLight: '#fef3c7',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  },
  {
    nom: 'Daniel Hector AZAH',
    poste: 'Directeur Technique',
    sub: 'Plomberie & Froid',
    initiales: 'DH',
    photo: photoDirHector,
    accent: '#059669',
    accentLight: '#d1fae5',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
];

/* ── Administration ── */
const admin = [
  { nom: 'Annette BESSANH',      poste: 'DRH & Assistante de Direction', initiales: 'AB', color: '#6366f1', bg: '#eef2ff', photo: photoDRH },
  { nom: 'Hamoudath DJALADO',    poste: 'Secrétaire administrative',      initiales: 'HD', color: '#0A2558', bg: '#e8eef8', photo: photoSecretaire },
  { nom: 'Donatien AMOUSSOU',    poste: 'Surveillant général',            initiales: 'DA', color: '#0891b2', bg: '#e0f2fe', photo: photoSurveillant },
  { nom: 'Samuel BOTON',         poste: 'Comptable',                      initiales: 'SB', color: '#059669', bg: '#d1fae5', photo: photoComptable },
  { nom: 'Charlotte DJITRINOU',  poste: 'Magasinière',                    initiales: 'CD', color: '#7c3aed', bg: '#ede9fe', photo: null },
  { nom: 'Abariki HAMA',         poste: 'Gardien',                        initiales: 'AH', color: '#374151', bg: '#f1f5f9', photo: null },
];

/* ── Corps enseignant ── */
const formateurs = [
  { nom: 'Didier Isaac AZOKLI',       metier: 'Électricité',             color: '#d97706', bg: '#fef3c7' },
  { nom: 'Donald M. ZEVOUNOU',        metier: 'Électricité',             color: '#d97706', bg: '#fef3c7' },
  { nom: 'Bares ANAGONOU',            metier: 'Électricité',             color: '#d97706', bg: '#fef3c7' },
  { nom: 'Narcisse HOUESSINON',       metier: 'Froid & Climatisation',   color: '#0891b2', bg: '#e0f2fe' },
  { nom: 'Hermann DJITRINOU',         metier: 'Froid & Climatisation',   color: '#0891b2', bg: '#e0f2fe' },
  { nom: 'Casimir AMOUZOUN',          metier: 'Froid & Climatisation',   color: '#0891b2', bg: '#e0f2fe' },
  { nom: 'Michel ADJALALA',           metier: 'Plomberie',               color: '#059669', bg: '#d1fae5' },
  { nom: 'Rodrigue C. A. S. ADJOU',   metier: 'Plomberie',               color: '#059669', bg: '#d1fae5' },
  { nom: 'Daniel Hector AZA',         metier: 'Plomberie',               color: '#059669', bg: '#d1fae5' },
  { nom: 'Auriac OUINSAVI',           metier: 'Peinture & Décoration',   color: '#db2777', bg: '#fce7f3' },
  { nom: 'Eric KAHOUNDE',             metier: 'Peinture & Décoration',   color: '#db2777', bg: '#fce7f3' },
  { nom: 'Sophie KPAVODE',            metier: 'Maçonnerie & Carrelage',  color: '#7c3aed', bg: '#ede9fe' },
  { nom: "Joseph d'ALMEIDA",          metier: 'Maçonnerie & Carrelage',  color: '#7c3aed', bg: '#ede9fe' },
  { nom: 'Saturnin M. TAKOLODJOU',    metier: 'Menuiserie Bois & Alu.',  color: '#ea580c', bg: '#fff7ed' },
];

/* ── Carte direction — grande photo portrait ── */
function DirectionCard({ p, delay }) {
  const [ref, vis] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal-scale ${vis ? 'visible' : ''} group bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Zone photo — grande, pleine largeur */}
      <div className="relative overflow-hidden" style={{ height: '240px' }}>
        {p.photo ? (
          <img
            src={p.photo}
            alt={p.nom}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* Pas de photo : fond dégradé avec grandes initiales */
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: p.gradient }}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white font-black text-4xl">{p.initiales}</span>
              </div>
            </div>
          </div>
        )}
        {/* Bande colorée en bas de l'image */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{ background: p.gradient }}
        />
      </div>

      {/* Texte */}
      <div className="px-5 py-4 text-center">
        <p className="font-black text-[#0A2558] text-sm leading-tight">{p.nom}</p>
        <span
          className="inline-block mt-2 text-[11px] font-bold px-3 py-1.5 rounded-full leading-tight"
          style={{ color: p.accent, background: p.accentLight }}
        >
          {p.poste}
        </span>
        <p className="text-slate-400 text-xs mt-1.5">{p.sub}</p>
      </div>
    </div>
  );
}

/* ── Ligne admin/formateur ── */
function PersonRow({ p, delay, visible }) {
  return (
    <div
      className={`reveal ${visible ? 'visible' : ''} flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5 border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Photo ou initiales */}
      {p.photo ? (
        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 ring-2 ring-slate-100">
          <img src={p.photo} alt={p.nom} className="w-full h-full object-cover object-top" />
        </div>
      ) : (
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-sm font-black shrink-0"
          style={{ color: p.color, background: p.bg || '#f1f5f9' }}
        >
          {p.initiales || p.nom.charAt(0)}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-[#0A2558] text-sm truncate">{p.nom}</p>
        <p className="text-slate-400 text-xs mt-0.5 truncate">{p.poste || p.metier}</p>
      </div>
      {p.metier && (
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 hidden sm:block"
          style={{ color: p.color, background: p.bg }}
        >
          {p.metier}
        </span>
      )}
    </div>
  );
}

export default function Equipe() {
  const [refTitle, visTitle] = useInView();
  const [refAdmin, visAdmin] = useInView();
  const [refFmt,   visFmt]   = useInView();

  return (
    <section id="equipe" className="section-pad bg-[#F8F9FC]">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Notre équipe</p>
          <h2 className="title">
            Les visages derrière <span>ALCILE</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Direction, administration et corps enseignant — tous engagés pour votre réussite.
          </p>
        </div>

        {/* ── Direction — 6 membres, grille 3+3 ── */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-6 rounded-full bg-[#F97316]" />
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Direction & Conseil</p>
        </div>

        {/* Ligne 1 — Fondateur + CA (3 membres) */}
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          {direction.slice(0, 3).map((p, i) => (
            <DirectionCard key={p.nom} p={p} delay={i * 80} />
          ))}
        </div>
        {/* Ligne 2 — Dir. Études + 2 Dir. Techniques (3 membres) */}
        <div className="grid sm:grid-cols-3 gap-4 mb-14">
          {direction.slice(3, 6).map((p, i) => (
            <DirectionCard key={p.nom} p={p} delay={(i + 3) * 80} />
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
            <div className="space-y-2.5">
              {admin.map((p, i) => (
                <PersonRow key={p.nom} p={p} delay={i * 55} visible={visAdmin} />
              ))}
            </div>
          </div>

          {/* Corps enseignant */}
          <div ref={refFmt}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 rounded-full bg-[#0A2558]" />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Corps enseignant ({formateurs.length} formateurs)
              </p>
            </div>
            <div className="space-y-2.5">
              {formateurs.map((p, i) => (
                <PersonRow key={p.nom} p={p} delay={i * 40} visible={visFmt} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
