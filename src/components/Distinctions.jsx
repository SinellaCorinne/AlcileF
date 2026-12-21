import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import { useInView } from '../hooks/useInView';

/* Import de toutes les distinctions */
import d1  from '../assets/images/photos/distinction1.jpeg';
import d2  from '../assets/images/photos/distinction2.jpeg';
import d3  from '../assets/images/photos/distinction3.jpeg';
import d4  from '../assets/images/photos/distinction4.jpeg';
import d5  from '../assets/images/photos/distinction5.jpeg';
import d6  from '../assets/images/photos/distinction6.jpeg';
import d7  from '../assets/images/photos/distinction7.jpeg';
import d8  from '../assets/images/photos/distinction8.jpeg';
import d9  from '../assets/images/photos/distinction9.jpeg';
import d10 from '../assets/images/photos/distinction10.jpeg';
import d11 from '../assets/images/photos/distinction11.jpeg';
import d12 from '../assets/images/photos/distinction12.jpeg';
import d13 from '../assets/images/photos/distinction13.jpeg';
import d14 from '../assets/images/photos/distinction14.jpeg';
import d15 from '../assets/images/photos/distinction15.jpeg';
import d16 from '../assets/images/photos/distinction16.jpeg';
import d17 from '../assets/images/photos/distinction17.jpeg';
import d18 from '../assets/images/photos/distinction18.jpeg';
import d19 from '../assets/images/photos/distinction19.jpeg';
import d20 from '../assets/images/photos/distinction20.jpeg';
import d21 from '../assets/images/photos/distinction21.jpeg';
import d22 from '../assets/images/photos/distinction22.jpeg';
import d23 from '../assets/images/photos/distinction23.jpeg';
import d24 from '../assets/images/photos/distinction24.jpeg';

const distinctions = [d1,d2,d3,d4,d5,d6,d7,d8,d9,d10,d11,d12,d13,d14,d15,d16,d17,d18,d19,d20,d21,d22,d23,d24];

export default function Distinctions() {
  const [lightbox, setLightbox] = useState(null);
  const [refTitle, visTitle]    = useInView();

  const prev = () => setLightbox(i => (i - 1 + distinctions.length) % distinctions.length);
  const next = () => setLightbox(i => (i + 1) % distinctions.length);

  return (
    <section id="distinctions" className="section-pad bg-[#F8F9FC]">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Remises de distinctions</p>
          <h2 className="title">
            Distinctions <span>décernées</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            ALCILE SERVICE FORMATION récompense les entreprises partenaires,
            les acteurs du secteur et les personnalités qui soutiennent
            la formation professionnelle au Bénin.
          </p>
        </div>

        {/* Grille distinctions */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {distinctions.map((src, i) => {
            const [ref, vis] = useInView();
            return (
              <button
                key={i}
                ref={ref}
                onClick={() => setLightbox(i)}
                className={`reveal-scale ${vis ? 'visible' : ''} group relative overflow-hidden rounded-2xl bg-white border border-slate-100 aspect-square cursor-zoom-in hover:shadow-lg hover:-translate-y-1 transition-all`}
                style={{ transitionDelay: `${(i % 6) * 50}ms` }}
                aria-label={`Distinction ${i + 1}`}
              >
                <img
                  src={src}
                  alt={`Distinction ${i + 1} — ALCILE SERVICE FORMATION`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#0A2558]/0 group-hover:bg-[#0A2558]/30 transition-all flex items-center justify-center">
                  <Award size={22} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          onKeyDown={e => {
            if (e.key === 'Escape') setLightbox(null);
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
          }}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
        >
          <button onClick={() => setLightbox(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
            <X size={20} />
          </button>
          <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
            <ChevronLeft size={24} />
          </button>
          <img
            src={distinctions[lightbox]}
            alt={`Distinction ${lightbox + 1}`}
            className="max-h-[88vh] max-w-[88vw] object-contain rounded-xl"
            onClick={e => e.stopPropagation()}
          />
          <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
            <ChevronRight size={24} />
          </button>
          <p className="absolute bottom-4 text-white/50 text-xs">{lightbox + 1} / {distinctions.length}</p>
        </div>
      )}
    </section>
  );
}
