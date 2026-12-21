import { ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

/* ── Images partenaires réelles ── */
import p1  from '../assets/images/photos/partenaire1.jpeg';
import p2  from '../assets/images/photos/partenaire2.jpeg';
import p3  from '../assets/images/photos/partenaires3.jpeg';
import p4  from '../assets/images/photos/partenaire4.jpeg';
import p5  from '../assets/images/photos/partenaire5.jpeg';
import p6  from '../assets/images/photos/partenaire6.jpeg';
import p7  from '../assets/images/photos/partenaire7.jpeg';
import p8  from '../assets/images/photos/partenaire8.jpeg';
import p9  from '../assets/images/photos/partenaire9.jpeg';
import p10 from '../assets/images/photos/partenaire10.jpeg';
import p11 from '../assets/images/photos/partenaire11.jpeg';

const logos = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11];
/* Dupliqué pour le défilement infini */
const loopLogos = [...logos, ...logos];

export default function Partenaires() {
  const [refTitle, visTitle] = useInView();
  const [refCTA,   visCTA]   = useInView();

  return (
    <section id="partenaires" className="section-pad bg-white overflow-hidden">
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

        {/* Stats */}
        <div className={`reveal ${visTitle ? 'visible' : ''} grid grid-cols-3 gap-4 mb-14 max-w-lg mx-auto`}>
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
      </div>

      {/* ── Bande défilante infinie ── */}
      <div className="relative mb-14">
        {/* Dégradés latéraux */}
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div
            className="flex gap-6 items-center"
            style={{
              width: 'max-content',
              animation: 'scrollLogos 28s linear infinite',
            }}
          >
            {loopLogos.map((src, i) => (
              <div
                key={i}
                className="w-32 h-20 bg-[#F8F9FC] border border-slate-100 rounded-2xl overflow-hidden flex items-center justify-center shrink-0 hover:border-[#F97316]/40 hover:shadow-md transition-all"
              >
                <img
                  src={src}
                  alt={`Partenaire ${(i % logos.length) + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="wrap">
        <div ref={refCTA} className={`reveal ${visCTA ? 'visible' : ''}`}>
          <div className="bg-gradient-to-r from-[#0A2558] to-[#163070] rounded-3xl p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-black text-xl mb-2">Votre entreprise peut devenir partenaire</h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-md">
                Accueillez nos apprenants en stage, participez à leur formation terrain
                et bénéficiez d'un vivier de techniciens qualifiés pour vos recrutements.
              </p>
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

      <style>{`
        @keyframes scrollLogos {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
