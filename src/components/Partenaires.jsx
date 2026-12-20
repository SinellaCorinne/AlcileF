import { Handshake, Building2, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

/*
  Ajoutez vos partenaires ici.
  Chaque entrée : { nom, secteur, description }
  Si vous avez un logo, remplacez `initiales` par un import d'image.
*/
const partenaires = [
  {
    initiales: 'BTP',
    nom: 'Entreprises BTP Locales',
    secteur: 'Bâtiment & Travaux Publics',
    description: 'Sociétés de construction et de génie civil qui accueillent nos apprenants en stage et recrutent nos diplômés.',
    color: '#0A2558',
    bg: '#e8eef8',
  },
  {
    initiales: 'ÉLEC',
    nom: 'Installateurs Électriciens',
    secteur: 'Électricité & Énergie solaire',
    description: 'Entreprises spécialisées en installation électrique, réseaux et énergies renouvelables partenaires pour les stages.',
    color: '#d97706',
    bg: '#fef3c7',
  },
  {
    initiales: 'FROID',
    nom: 'Sociétés Froid & Clim',
    secteur: 'Climatisation & Réfrigération',
    description: 'Entreprises de maintenance et installation de systèmes de climatisation et de réfrigération.',
    color: '#0891b2',
    bg: '#e0f2fe',
  },
  {
    initiales: 'INFO',
    nom: 'Structures Informatiques',
    secteur: 'Informatique & Bureautique',
    description: 'Cabinets et entreprises du secteur numérique qui accueillent les apprenants en informatique et graphisme.',
    color: '#7c3aed',
    bg: '#ede9fe',
  },
];

export default function Partenaires() {
  const [refTitle, visTitle] = useInView();
  const [refCards, visCards] = useInView();
  const [refCTA,   visCTA]   = useInView();

  return (
    <section id="partenaires" className="section-pad bg-white">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Partenariats</p>
          <h2 className="title">
            Nos entreprises <span>partenaires</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            ALCILE SERVICE FORMATION collabore avec des entreprises et structures
            du secteur pour garantir 2 mois de stage professionnel annuel
            et favoriser l'insertion de nos diplômés.
          </p>
        </div>

        {/* Bannière chiffres */}
        <div className={`reveal ${visTitle ? 'visible' : ''} grid grid-cols-3 gap-4 mb-14 max-w-xl mx-auto`}>
          {[
            { val: '2 mois', lbl: 'de stage / an' },
            { val: '100 %', lbl: 'stage garanti' },
            { val: '7',     lbl: 'filières concernées' },
          ].map(({ val, lbl }) => (
            <div key={lbl} className="bg-[#F8F9FC] border border-slate-100 rounded-2xl p-4 text-center">
              <p className="font-black text-[#F97316] text-xl leading-none">{val}</p>
              <p className="text-slate-500 text-xs mt-1">{lbl}</p>
            </div>
          ))}
        </div>

        {/* Cartes partenaires */}
        <div
          ref={refCards}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14"
        >
          {partenaires.map((p, i) => (
            <div
              key={p.nom}
              className={`card reveal-scale ${visCards ? 'visible' : ''} p-6 flex flex-col`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Logo / initiales */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm mb-5 shrink-0"
                style={{ color: p.color, background: p.bg }}
              >
                {p.initiales}
              </div>
              <h3 className="font-black text-[#0A2558] text-sm leading-tight mb-1">{p.nom}</h3>
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full inline-block mb-3 w-fit"
                style={{ color: p.color, background: p.bg }}
              >
                {p.secteur}
              </span>
              <p className="text-slate-500 text-xs leading-relaxed flex-1">{p.description}</p>
            </div>
          ))}
        </div>

        {/* CTA — devenir partenaire */}
        <div ref={refCTA} className={`reveal ${visCTA ? 'visible' : ''}`}>
          <div className="bg-gradient-to-r from-[#0A2558] to-[#163070] rounded-3xl p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                <Handshake size={28} className="text-[#F97316]" />
              </div>
              <div>
                <h3 className="font-black text-xl mb-1">Votre entreprise peut devenir partenaire</h3>
                <p className="text-white/65 text-sm leading-relaxed max-w-md">
                  Accueillez nos apprenants en stage, participez à leur formation terrain
                  et bénéficiez d'un vivier de techniciens qualifiés pour vos recrutements.
                </p>
              </div>
            </div>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn btn-primary shrink-0"
            >
              Nous contacter
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
