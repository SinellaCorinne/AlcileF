import { FileText, Package, Download, CheckCircle, Briefcase } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import prospectusImg from '../assets/images/WhatsApp Image 2026-12-01 at 20.23.38 (2).jpeg';

const dossier = [
  'Fiche d\'inscription à retirer au secrétariat',
  'Preuve de la dernière année scolaire',
  'Copie de l\'acte de naissance sécurisé',
  'Huit (08) photos d\'identité',
  'Deux (02) cartables à sangle',
  'Une (01) ramette de papier A4 par an',
];

const fournitures_btp = [
  '2 cahiers de TP',
  '5 cahiers de 200 pages',
  '5 cahiers de 100 pages',
  '1 vrai dessinateur',
  '1 boîte de crayons 12 couleurs',
  '1 houe · 1 râteau · 1 balai debout',
];

const fournitures_info = [
  '10 cahiers de 100 pages',
  '1 balai debout',
  '2 ramettes de papier A4',
  '2 bics bleu & 2 bics rouge',
  '1 clé USB de 8 GB',
];

export default function Conditions() {
  const [refTitle, visTitle] = useInView();
  const [refCards, visCards] = useInView();
  const [refDl, visDl]       = useInView();

  return (
    <section id="conditions" className="section-pad bg-[#F8F9FC]">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Admission</p>
          <h2 className="title">
            Conditions d'<span>inscription</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Niveaux CEP · BEPC · BAC et plus — à partir de 14 ans.
            Béninois et étrangers acceptés.
          </p>
        </div>

        {/* 4 cards */}
        <div
          ref={refCards}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14`}
        >
          {/* Conditions générales */}
          <div className={`card reveal-scale ${visCards ? 'visible' : ''} p-7`} style={{ transitionDelay: '0ms' }}>
            <div className="w-12 h-12 bg-[#0A2558]/8 rounded-2xl flex items-center justify-center mb-5">
              <FileText size={20} className="text-[#0A2558]" />
            </div>
            <h3 className="font-black text-[#0A2558] text-base mb-4">Conditions générales</h3>
            <ul className="space-y-3">
              {[
                ['Niveau scolaire', 'CEP · BEPC · BAC & Plus'],
                ['Âge minimum',     '14 ans'],
                ['Nationalité',     'Béninois & Étrangers'],
              ].map(([lbl, val]) => (
                <li key={lbl} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{lbl}</p>
                    <p className="text-xs text-slate-500">{val}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Stage professionnel */}
          <div className={`card reveal-scale ${visCards ? 'visible' : ''} p-7 border-[#F97316]/30`} style={{ transitionDelay: '80ms', borderColor: 'rgba(249,115,22,0.25)' }}>
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-5">
              <Briefcase size={20} className="text-[#F97316]" />
            </div>
            <h3 className="font-black text-[#0A2558] text-base mb-4">Stage professionnel</h3>
            <ul className="space-y-3">
              {[
                ['Durée',       '2 mois par an'],
                ['Fréquence',   'Annuel au cours de la formation'],
                ['Lieu',        'Entreprise ou structure partenaire'],
                ['Objectif',    'Mise en pratique sur le terrain réel'],
                ['Encadrement', 'Suivi par le centre et l\'entreprise'],
              ].map(([lbl, val]) => (
                <li key={lbl} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F97316] mt-2 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{lbl}</p>
                    <p className="text-xs text-slate-500">{val}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 bg-orange-50 rounded-xl px-3 py-2 text-xs text-[#F97316] font-semibold">
              🏭 Garanti pour chaque apprenant
            </div>
          </div>

          {/* Dossier */}
          <div className={`card reveal-scale ${visCards ? 'visible' : ''} p-7`} style={{ transitionDelay: '160ms' }}>
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-5">
              <FileText size={20} className="text-blue-600" />
            </div>
            <h3 className="font-black text-[#0A2558] text-base mb-4">Dossier à fournir</h3>
            <ul className="space-y-2">
              {dossier.map(d => (
                <li key={d} className="flex items-start gap-2.5 text-xs text-slate-600">
                  <CheckCircle size={13} className="text-[#F97316] mt-0.5 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Fournitures */}
          <div className={`card reveal-scale ${visCards ? 'visible' : ''} p-7`} style={{ transitionDelay: '240ms' }}>
            <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-5">
              <Package size={20} className="text-purple-600" />
            </div>
            <h3 className="font-black text-[#0A2558] text-base mb-4">Fournitures</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Bâtiment</p>
            <ul className="space-y-1.5 mb-4">
              {fournitures_btp.map(f => (
                <li key={f} className="flex items-start gap-2 text-xs text-slate-600">
                  <span className="text-[#F97316] font-bold mt-0.5 shrink-0">•</span>{f}
                </li>
              ))}
            </ul>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Informatique</p>
            <ul className="space-y-1.5">
              {fournitures_info.map(f => (
                <li key={f} className="flex items-start gap-2 text-xs text-slate-600">
                  <span className="text-violet-500 font-bold mt-0.5 shrink-0">•</span>{f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Download prospectus */}
        <div ref={refDl} className={`reveal ${visDl ? 'visible' : ''}`}>
          <div className="card overflow-hidden">
            <div className="grid md:grid-cols-[1fr_auto] items-stretch">
              <div className="bg-gradient-to-br from-[#0A2558] to-[#163070] p-8 md:p-12 text-white">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                  <Download size={28} className="text-[#F97316]" />
                </div>
                <h3 className="font-black text-2xl mb-3">
                  Télécharger le prospectus
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-sm">
                  Toutes les informations sur les formations, les tarifs, les conditions
                  d'inscription et les fournitures en un seul document à emporter.
                </p>
                <a
                  href={prospectusImg}
                  download="Prospectus_ALCILE_SERVICE_FORMATION.jpeg"
                  className="btn btn-primary inline-flex"
                >
                  <Download size={15} />
                  Télécharger le prospectus
                </a>
              </div>
              <div className="hidden md:block w-64 overflow-hidden">
                <img
                  src={prospectusImg}
                  alt="Prospectus ALCILE SERVICE FORMATION"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
