import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Grid, LayoutGrid } from 'lucide-react';
import { useInView } from '../hooks/useInView';

import img01 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.53.jpeg';
import img02 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.54 (1).jpeg';
import img03 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.54 (2).jpeg';
import img04 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.54.jpeg';
import img05 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.55 (1).jpeg';
import img06 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.55 (2).jpeg';
import img07 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.55 (3).jpeg';
import img08 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.55.jpeg';
import img09 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.56 (1).jpeg';
import img10 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.56 (2).jpeg';
import img11 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.56 (3).jpeg';
import img12 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.56.jpeg';
import img13 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.57 (1).jpeg';
import img14 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.57.jpeg';
import img15 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.58 (1).jpeg';
import img16 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.58 (2).jpeg';
import img17 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.58.jpeg';
import img18 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.59 (1).jpeg';
import img19 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.59 (2).jpeg';
import img20 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.59 (3).jpeg';
import img21 from '../assets/images/WhatsApp Image 2026-12-01 at 20.02.59.jpeg';
import img22 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.00 (1).jpeg';
import img23 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.00 (2).jpeg';
import img24 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.00.jpeg';
import img25 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.01 (1).jpeg';
import img26 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.01 (2).jpeg';
import img27 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.01 (3).jpeg';
import img28 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.01.jpeg';
import img29 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.02 (1).jpeg';
import img30 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.02 (2).jpeg';
import img31 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.02 (3).jpeg';
import img32 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.02.jpeg';
import img33 from '../assets/images/WhatsApp Image 2026-12-01 at 20.03.03.jpeg';
import img34 from '../assets/images/WhatsApp Image 2026-12-01 at 20.15.59.jpeg';
import img35 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.00 (1).jpeg';
import img36 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.00 (2).jpeg';
import img37 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.00 (3).jpeg';
import img38 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.00.jpeg';
import img39 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.01.jpeg';
import img40 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.25 (1).jpeg';
import img41 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.25 (2).jpeg';
import img42 from '../assets/images/WhatsApp Image 2026-12-01 at 20.16.25.jpeg';

const allImages = [
  img01,img02,img03,img04,img05,img06,img07,img08,img09,img10,
  img11,img12,img13,img14,img15,img16,img17,img18,img19,img20,
  img21,img22,img23,img24,img25,img26,img27,img28,img29,img30,
  img31,img32,img33,img34,img35,img36,img37,img38,img39,img40,
  img41,img42,
];

const SHOW = 12;

function GalleryItem({ src, index, onOpen, delay }) {
  const [ref, visible] = useInView();
  return (
    <button
      ref={ref}
      onClick={() => onOpen(index)}
      className={`reveal-scale ${visible ? 'visible' : ''} group relative overflow-hidden rounded-2xl bg-slate-100 cursor-zoom-in block w-full`}
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={`Photo ${index + 1}`}
    >
      <img
        src={src}
        alt={`ALCILE SERVICE FORMATION — photo ${index + 1}`}
        className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[#0A2558]/0 group-hover:bg-[#0A2558]/40 transition-all duration-300 flex items-center justify-center">
        <div className="w-11 h-11 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
          <ZoomIn size={18} className="text-[#0A2558]" />
        </div>
      </div>
    </button>
  );
}

export default function Galerie() {
  const [lightbox, setLightbox] = useState(null);
  const [showAll, setShowAll]   = useState(false);
  const [refTitle, visTitle]    = useInView();

  const displayed = showAll ? allImages : allImages.slice(0, SHOW);

  const prev = () => setLightbox(i => (i - 1 + allImages.length) % allImages.length);
  const next = () => setLightbox(i => (i + 1) % allImages.length);

  return (
    <section id="galerie" className="section-pad bg-white">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Galerie</p>
          <h2 className="title">
            La vie au <span>centre</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Ateliers, salles de cours, travaux pratiques sur chantiers réels —
            {allImages.length} photos du quotidien au centre.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {displayed.map((src, i) => (
            <GalleryItem
              key={i}
              src={src}
              index={i}
              onOpen={setLightbox}
              delay={(i % 4) * 60}
            />
          ))}
        </div>

        {/* Show more */}
        {!showAll && allImages.length > SHOW && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="btn btn-outline-navy"
            >
              <LayoutGrid size={15} />
              Voir toutes les photos ({allImages.length})
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(null)}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
            if (e.key === 'Escape') setLightbox(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse de photos"
          tabIndex={0}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Fermer"
          >
            <X size={20} />
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            onClick={e => { e.stopPropagation(); prev(); }}
            aria-label="Précédent"
          >
            <ChevronLeft size={24} />
          </button>

          <img
            src={allImages[lightbox]}
            alt={`Photo ${lightbox + 1}`}
            className="max-h-[88vh] max-w-[88vw] object-contain rounded-xl"
            onClick={e => e.stopPropagation()}
          />

          {/* Next */}
          <button
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            onClick={e => { e.stopPropagation(); next(); }}
            aria-label="Suivant"
          >
            <ChevronRight size={24} />
          </button>

          {/* Counter */}
          <p className="absolute bottom-5 text-white/50 text-xs tracking-widest">
            {lightbox + 1} / {allImages.length}
          </p>
        </div>
      )}
    </section>
  );
}
