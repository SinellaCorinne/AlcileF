import { useState, useEffect } from 'react';
import { Calendar, Images, ArrowRight, X, ChevronLeft, ChevronRight, Play, Video } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { client, urlFor, QUERY_ACTUALITES, QUERY_ACTUALITE_BY_SLUG } from '../lib/sanity';

/* ── Labels et couleurs des catégories ── */
const CATEGORIES = {
  annonce:     { label: 'Annonce',     emoji: '📢', color: 'text-blue-700',   bg: 'bg-blue-50',   border: 'border-blue-100' },
  evenement:   { label: 'Événement',   emoji: '🎓', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-100' },
  photos:      { label: 'Photos',      emoji: '📸', color: 'text-pink-700',   bg: 'bg-pink-50',   border: 'border-pink-100' },
  video:       { label: 'Vidéo',       emoji: '🎬', color: 'text-red-700',    bg: 'bg-red-50',    border: 'border-red-100' },
  resultats:   { label: 'Résultats',   emoji: '🏆', color: 'text-yellow-700', bg: 'bg-yellow-50', border: 'border-yellow-100' },
  information: { label: 'Information', emoji: '📋', color: 'text-slate-700',  bg: 'bg-slate-50',  border: 'border-slate-100' },
};

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

function extractYoutubeId(url) {
  if (!url) return '';
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : '';
}

/* ── Carte actualité ── */
function ActualiteCard({ article, onClick, delay }) {
  const [ref, vis] = useInView();
  const cat = CATEGORIES[article.categorie] || CATEGORIES.information;

  return (
    <button
      ref={ref}
      onClick={() => onClick(article)}
      className={`reveal-scale ${vis ? 'visible' : ''} card text-left w-full group cursor-pointer`}
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={`Lire l'actualité : ${article.titre}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48 bg-gradient-to-br from-[#0A2558] to-[#163070]">
        {article.imageUne?.asset ? (
          <img
            src={urlFor(article.imageUne).width(600).height(300).fit('crop').url()}
            alt={article.imageUne.alt || article.titre}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-30">
            <span className="text-6xl">{cat.emoji}</span>
          </div>
        )}
        {/* Badge catégorie */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5 ${cat.bg} ${cat.color} text-xs font-bold px-3 py-1 rounded-full border ${cat.border}`}>
          <span>{cat.emoji}</span>
          <span>{cat.label}</span>
        </div>
        {/* Badge galerie */}
        {article.nbPhotos > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded-full">
            <Images size={11} />
            <span>{article.nbPhotos}</span>
          </div>
        )}
        {/* Badge vidéo */}
        {article.nbVideos > 0 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-red-600/90 text-white text-xs font-bold px-2 py-1 rounded-full">
            <Play size={10} fill="white" />
            <span>{article.nbVideos} vidéo{article.nbVideos > 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* Contenu */}
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-2">
          <Calendar size={11} />
          <span>{formatDate(article.datePublication)}</span>
        </div>
        <h3 className="font-black text-[#0A2558] text-base leading-tight mb-2 group-hover:text-[#F97316] transition-colors line-clamp-2">
          {article.titre}
        </h3>
        {article.resume && (
          <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">{article.resume}</p>
        )}
        <div className="flex items-center gap-1 text-[#F97316] text-xs font-bold mt-4">
          <span>Lire la suite</span>
          <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </button>
  );
}

/* ── Modal article complet ── */
function ArticleModal({ slug, onClose }) {
  const [article, setArticle] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!slug) return;
    client.fetch(QUERY_ACTUALITE_BY_SLUG, { slug })
      .then(setArticle)
      .catch(console.error);
  }, [slug]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && lightbox !== null)
        setLightbox(i => Math.max(0, i - 1));
      if (e.key === 'ArrowRight' && lightbox !== null && article?.galerie)
        setLightbox(i => Math.min(article.galerie.length - 1, i + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, article]);

  const cat = article ? (CATEGORIES[article.categorie] || CATEGORIES.information) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm overflow-y-auto py-8 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {!article ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-[#F97316] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Image */}
            {article.imageUne?.asset && (
              <div className="relative h-56 overflow-hidden">
                <img
                  src={urlFor(article.imageUne).width(800).height(400).fit('crop').url()}
                  alt={article.imageUne.alt || article.titre}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            )}

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-md"
              aria-label="Fermer"
            >
              <X size={18} className="text-slate-700" />
            </button>

            {/* Contenu */}
            <div className="p-6 md:p-8">
              {/* Meta */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {cat && (
                  <span className={`flex items-center gap-1.5 ${cat.bg} ${cat.color} text-xs font-bold px-3 py-1 rounded-full border ${cat.border}`}>
                    {cat.emoji} {cat.label}
                  </span>
                )}
                <span className="text-slate-400 text-xs flex items-center gap-1">
                  <Calendar size={11} /> {formatDate(article.datePublication)}
                </span>
              </div>

              <h2 className="font-black text-[#0A2558] text-xl leading-tight mb-4">
                {article.titre}
              </h2>

              {article.resume && (
                <p className="text-slate-600 text-sm leading-relaxed mb-5 italic border-l-4 border-[#F97316] pl-4">
                  {article.resume}
                </p>
              )}

              {/* Contenu portable (texte riche) */}
              {article.contenu?.map((block, i) => {
                if (block._type === 'block') {
                  const text = block.children?.map(c => c.text).join('') || '';
                  return (
                    <p key={i} className="text-slate-600 text-sm leading-relaxed mb-3">
                      {text}
                    </p>
                  );
                }
                if (block._type === 'image' && block.asset) {
                  return (
                    <figure key={i} className="my-5">
                      <img
                        src={urlFor(block).width(700).url()}
                        alt={block.alt || ''}
                        className="w-full rounded-2xl object-cover"
                      />
                      {block.legende && (
                        <figcaption className="text-xs text-slate-400 text-center mt-2">
                          {block.legende}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                return null;
              })}

              {/* Galerie photos */}
              {article.galerie?.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                    <Images size={13} /> Galerie ({article.galerie.length} photos)
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {article.galerie.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setLightbox(i)}
                        className="aspect-square overflow-hidden rounded-xl cursor-zoom-in group"
                      >
                        <img
                          src={urlFor(img).width(200).height(200).fit('crop').url()}
                          alt={img.alt || `Photo ${i + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Vidéos */}
              {article.videos?.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                    <Play size={13} /> Vidéos ({article.videos.length})
                  </p>
                  <div className="space-y-4">
                    {article.videos.map((v, i) => (
                      <div key={v._key || i} className="rounded-2xl overflow-hidden bg-slate-900">
                        {v._type === 'videoFichier' && v.fichierUrl ? (
                          <>
                            {v.titre && (
                              <p className="text-white text-sm font-semibold px-4 pt-3 pb-1">{v.titre}</p>
                            )}
                            <video
                              src={v.fichierUrl}
                              controls
                              playsInline
                              preload="metadata"
                              className="w-full max-h-72 object-contain"
                              poster={v.miniature?.asset ? urlFor(v.miniature).width(640).url() : undefined}
                            >
                              Votre navigateur ne prend pas en charge la lecture vidéo.
                            </video>
                          </>
                        ) : v._type === 'videoLien' && v.url ? (
                          <>
                            {v.titre && (
                              <p className="text-white text-sm font-semibold px-4 pt-3 pb-2">{v.titre}</p>
                            )}
                            {/* YouTube embed */}
                            {v.url.includes('youtube.com') || v.url.includes('youtu.be') ? (
                              <div className="relative aspect-video">
                                <iframe
                                  src={`https://www.youtube.com/embed/${extractYoutubeId(v.url)}`}
                                  title={v.titre || 'Vidéo YouTube'}
                                  className="w-full h-full"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                            ) : (
                              /* Autres liens : bouton */
                              <a
                                href={v.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 p-4 hover:bg-slate-800 transition-colors"
                              >
                                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                                  <Play size={18} fill="white" className="text-white" />
                                </div>
                                <div>
                                  <p className="text-white text-sm font-semibold">{v.titre || 'Regarder la vidéo'}</p>
                                  <p className="text-slate-400 text-xs truncate max-w-xs">{v.url}</p>
                                </div>
                              </a>
                            )}
                          </>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Lightbox galerie */}
      {lightbox !== null && article?.galerie && (
        <div
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>
          <button
            className="absolute left-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            onClick={e => { e.stopPropagation(); setLightbox(i => Math.max(0, i - 1)); }}
          >
            <ChevronLeft size={24} />
          </button>
          <img
            src={urlFor(article.galerie[lightbox]).width(1200).url()}
            alt={article.galerie[lightbox].alt || `Photo ${lightbox + 1}`}
            className="max-h-[88vh] max-w-[88vw] object-contain rounded-xl"
            onClick={e => e.stopPropagation()}
          />
          <button
            className="absolute right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            onClick={e => { e.stopPropagation(); setLightbox(i => Math.min(article.galerie.length - 1, i + 1)); }}
          >
            <ChevronRight size={24} />
          </button>
          <p className="absolute bottom-4 text-white/50 text-xs">
            {lightbox + 1} / {article.galerie.length}
          </p>
        </div>
      )}
    </div>
  );
}

/* ── Section principale ── */
export default function Actualites() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filtre, setFiltre]     = useState('tous');
  const [selected, setSelected] = useState(null);
  const [refTitle, visTitle]    = useInView();

  useEffect(() => {
    client.fetch(QUERY_ACTUALITES)
      .then(data => { setArticles(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtres = ['tous', ...Object.keys(CATEGORIES)];
  const affichés = filtre === 'tous'
    ? articles
    : articles.filter(a => a.categorie === filtre);

  return (
    <section id="actualites" className="section-pad bg-white">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Actualités</p>
          <h2 className="title">
            La vie du <span>centre</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Événements, remises de diplômes, photos, annonces —
            toute l'actualité d'ALCILE SERVICE FORMATION.
          </p>
        </div>

        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filtres.map(f => {
            const cat = CATEGORIES[f];
            const actif = filtre === f;
            return (
              <button
                key={f}
                onClick={() => setFiltre(f)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  actif
                    ? 'bg-[#0A2558] text-white border-[#0A2558]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#0A2558] hover:text-[#0A2558]'
                }`}
              >
                {cat ? cat.emoji : '🗂'}{' '}
                {cat ? cat.label : 'Tous'}
              </button>
            );
          })}
        </div>

        {/* Contenu */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-4 border-[#F97316] border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-400 text-sm">Chargement des actualités…</p>
          </div>
        ) : affichés.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">📭</p>
            <p className="font-bold text-[#0A2558] text-lg">Aucune actualité pour le moment</p>
            <p className="text-slate-400 text-sm mt-2">
              Les prochaines actualités seront publiées ici.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {affichés.map((article, i) => (
              <ActualiteCard
                key={article._id}
                article={article}
                onClick={a => setSelected(a.slug.current)}
                delay={(i % 3) * 70}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <ArticleModal slug={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
