import { CheckCircle, Building2, GraduationCap, Wrench, Hammer } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const avantages = [
  'Réduction de 10 % de scolarité pour les apprenantes',
  '2 mois de stage professionnel annuel en entreprise ou structure partenaire',
  'Diplômes d\'État (CQM & CQP) + Attestation du Centre (AFFP)',
  'Accompagnement à la création d\'entreprise à l\'issue de la formation',
  'Hébergement disponible pour les apprenants venant de loin',
  'Site officiel d\'examen national du CQM dans les filières bâtiment',
];

const infra = [
  { icon: Building2,     value: '4',   label: 'Salles de cours',  sub: 'dont 1 informatique' },
  { icon: Wrench,        value: '4',   label: 'Salles de TP',     sub: '30 apprenants / salle' },
  { icon: GraduationCap, value: '22',  label: 'Places hébergement', sub: 'apprenants éloignés' },
  { icon: Hammer,        value: '16',  label: 'Formateurs',       sub: 'professionnels terrain' },
];

export default function About() {
  const [refTitle, visTitle] = useInView();
  const [refLeft,  visLeft]  = useInView();
  const [refRight, visRight] = useInView();
  const [refCards, visCards] = useInView();

  return (
    <section id="a-propos" className="section-pad bg-white">
      <div className="wrap">

        <div ref={refTitle} className={`text-center mb-16 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">À propos</p>
          <h2 className="title mx-auto" style={{ maxWidth: '540px' }}>
            Un centre de formation <span>reconnu</span> et agréé
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Filiale de <strong>ALCILE SERVICE BTP</strong> (RCCM n° RB/COT/09 A-6803),
            agréé par le Ministère des Enseignements Secondaire, Technique
            et de la Formation Professionnelle du Bénin depuis 2023.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start mb-16">

          {/* Gauche */}
          <div ref={refLeft} className={`reveal-left ${visLeft ? 'visible' : ''}`}>
            <div className="bg-gradient-to-br from-[#0A2558] to-[#163070] rounded-3xl p-8 text-white mb-8">
              <h3 className="font-black text-xl mb-3">Notre mission</h3>
              <p className="text-white/75 leading-relaxed text-sm">
                Former des techniciens et artisans compétents, prêts à l'emploi
                et capables de créer leur propre activité. Notre pédagogie combine
                cours théoriques et immersion terrain avec <strong className="text-white">
                70 % de pratique</strong> sur de vrais chantiers.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { pct: '30 %',  lbl: 'Théorie en classe' },
                  { pct: '70 %',  lbl: 'Pratique chantier' },
                  { pct: '100 %', lbl: 'Diplôme garanti' },
                ].map(({ pct, lbl }) => (
                  <div key={lbl} className="bg-white/10 rounded-xl p-3 text-center">
                    <p className="font-black text-lg text-[#F97316] leading-none">{pct}</p>
                    <p className="text-white/60 text-[11px] mt-1 leading-tight">{lbl}</p>
                  </div>
                ))}
              </div>

              {/* Examen CQM — libellé clair */}
              <div className="mt-4 bg-white/8 rounded-xl px-4 py-3 flex items-start gap-3">
                <span className="text-[#F97316] text-lg mt-0.5">🏛️</span>
                <p className="text-white/70 text-xs leading-relaxed">
                  <strong className="text-white">Site officiel d'examen national du CQM</strong>
                  {' '}— Le centre accueille les épreuves du Certificat de Qualification
                  aux Métiers (État) pour les filières bâtiment.
                </p>
              </div>
            </div>

            <h3 className="font-bold text-[#0A2558] text-base mb-4">Ce que vous gagnez</h3>
            <ul className="space-y-3">
              {avantages.map(a => (
                <li key={a} className="flex items-start gap-3">
                  <CheckCircle size={17} className="text-[#F97316] mt-0.5 shrink-0" />
                  <span className="text-slate-700 text-sm leading-relaxed">{a}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Droite */}
          <div ref={refRight} className={`reveal-right ${visRight ? 'visible' : ''} space-y-6`}>

            <div className="bg-[#F8F9FC] rounded-2xl p-6 border border-slate-100">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Horaires</p>
              <p className="font-black text-[#0A2558] text-lg">Lundi — Vendredi</p>
              <p className="text-[#F97316] font-semibold">7 h 00 → 17 h 30</p>
            </div>

            <div className="bg-[#F8F9FC] rounded-2xl p-6 border border-slate-100">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Agrément officiel</p>
              <p className="font-mono text-xs text-slate-700 leading-relaxed">
                N° 042/MESTFP/DC/SGM/DIPIQ/<br />DESTFP/DPAF/SGSI/SA/028SGG23
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Ministère des Enseignements Secondaire, Technique
                et de la Formation Professionnelle du Bénin — 2023
              </p>
            </div>

            {/* Sigles */}
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Diplômes décernés</p>
              <ul className="space-y-2">
                {[
                  ['CQM',  'Certificat de Qualification aux Métiers (diplôme d\'État)'],
                  ['CQP',  'Certificat de Qualification Professionnelle (diplôme d\'État)'],
                  ['AFFP', 'Attestation de Fin de Formation Professionnelle (Centre)'],
                ].map(([s, d]) => (
                  <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
                    <span className="font-black text-[#F97316] shrink-0 w-10">{s}</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <iframe
                title="Localisation ALCILE SERVICE FORMATION"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1982!2d2.2792399!3d6.4585569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1024a7003a87f1af%3A0x86d9837c26248075!2sFORMATION%20PROFESSIONNELLE%20DES%20M%C3%89TIERS%20DE%20B%C3%82TIMENT%20ALCILE%20SERVICE%20FORMATION!5e0!3m2!1sfr!2sbj!4v1700000000000!5m2!1sfr!2sbj"
                width="100%" height="200" style={{ border: 0, display: 'block' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="bg-white px-4 py-3">
                <p className="text-xs text-slate-600">Abomey-Calavi / Ouédo · Cité Boni Yayi, Villa 69 L 4</p>
                <a href="https://www.google.com/maps/place/FORMATION+PROFESSIONNELLE+DES+M%C3%89TIERS+DE+B%C3%82TIMENT+ALCILE+SERVICE+FORMATION/@6.458559,2.279249,17z" target="_blank" rel="noopener noreferrer" className="text-xs text-[#F97316] font-semibold hover:underline">
                  Ouvrir dans Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Infra */}
        <div ref={refCards} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {infra.map(({ icon: Icon, value, label, sub }, i) => (
            <div key={label} className={`card reveal-scale ${visCards ? 'visible' : ''} p-6 text-center`} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-[#0A2558]/6 flex items-center justify-center">
                <Icon size={22} className="text-[#0A2558]" />
              </div>
              <p className="font-black text-3xl text-[#F97316] leading-none">{value}</p>
              <p className="font-bold text-[#0A2558] text-sm mt-1">{label}</p>
              <p className="text-slate-500 text-xs mt-0.5">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
