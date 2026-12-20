import { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { useInView } from '../hooks/useInView';

/* ⚠️ Ces frais s'ajoutent au coût de formation — NON inclus dans les totaux */
const fraisGeneraux = [
  { label: 'Inscription',        montant: '10 000 F' },
  { label: 'Uniforme',           montant: '20 000 F' },
  { label: 'Tenue de sport',     montant: '2 000 F' },
  { label: 'Kit de formation',   montant: '50 000 F' },
  { label: 'EPI',                montant: '25 000 F' },
  { label: 'Assurance',          montant: '2 000 F/an' },
  { label: 'Sortie pédagogique', montant: '10 000 F/an' },
];

const tarifs = [
  {
    genre: 'Garçon',
    total: '390 000',
    accentBg: 'bg-[#0A2558]',
    an1Total: '190 000 F CFA',
    an2Total: '200 000 F CFA',
    an1: ["80 000 F à l'inscription", '70 000 F au 30 Janvier', '40 000 F au 31 Mars'],
    an2: ["80 000 F à l'inscription", '70 000 F au 30 Janvier', '50 000 F au 31 Mars'],
  },
  {
    genre: 'Fille',
   
    total: '350 000',
    accentBg: 'bg-[#F97316]',
    highlight: true,
    an1Total: '170 000 F CFA',
    an2Total: '180 000 F CFA',
    an1: ["70 000 F à l'inscription", '60 000 F au 30 Janvier', '40 000 F au 31 Mars'],
    an2: ["80 000 F à l'inscription", '60 000 F au 30 Janvier', '40 000 F au 31 Mars'],
  },
  {
    genre: 'Étranger',
    total: '450 000',
    accentBg: 'bg-slate-700',
    an1Total: '230 000 F CFA',
    an2Total: '220 000 F CFA',
    an1: ["120 000 F à l'inscription", '70 000 F au 30 Janvier', '40 000 F au 31 Mars'],
    an2: ["120 000 F à l'inscription", '60 000 F au 30 Janvier', '40 000 F au 31 Mars'],
  },
];

function TarifCard({ t, delay }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`card reveal-scale ${visible ? 'visible' : ''} ${t.highlight ? 'ring-2 ring-[#F97316]' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {t.highlight && (
        <div className="bg-[#F97316] text-white text-xs font-bold text-center py-1.5 tracking-wide">
          ✦ TARIF PRÉFÉRENTIEL FILLES
        </div>
      )}

      {/* En-tête coloré */}
      <div className={`${t.accentBg} text-white px-6 py-5`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-black text-xl">{t.genre}</p>
            <p className="text-white/60 text-xs mt-0.5">Formation Bâtiment · 2 ans</p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-black text-2xl leading-none">{t.total}</p>
            <p className="text-white/60 text-xs">F CFA total</p>
            {t.badge && (
              <span className="mt-1 inline-block bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {t.badge}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Années */}
      <div className="p-4 grid grid-cols-2 gap-3">
        {[
          { label: '1ère Année', total: t.an1Total, items: t.an1 },
          { label: '2ème Année', total: t.an2Total, items: t.an2 },
        ].map(yr => (
          <div key={yr.label} className="bg-[#F8F9FC] rounded-xl p-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
              {yr.label}
            </p>
            <p className="font-black text-[#0A2558] text-sm mb-2">{yr.total}</p>
            <ul className="space-y-1.5">
              {yr.items.map((item, i) => (
                <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                  <span className="text-[#F97316] font-bold shrink-0">{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Tarifs() {
  const [showFrais, setShowFrais] = useState(false);
  const [refTitle, visTitle] = useInView();
  const [refInfo,  visInfo]  = useInView();
  const [refInfo2, visInfo2] = useInView();

  return (
    <section id="tarifs" className="section-pad bg-white">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Scolarité</p>
          <h2 className="title">
            Tarifs & <span>Modalités</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Payable en 3 versements échelonnés. Réduction de 10 % pour les apprenantes.
            Les frais généraux s'ajoutent au coût de formation.
          </p>
        </div>

        {/* ── Frais généraux (accordéon) ── */}
        <div ref={refInfo} className={`mb-10 reveal ${visInfo ? 'visible' : ''}`}>
          <button
            onClick={() => setShowFrais(s => !s)}
            className="w-full flex items-center justify-between gap-4 bg-[#F8F9FC] border border-slate-200 rounded-2xl px-6 py-4 hover:bg-slate-50 transition-colors text-left"
            aria-expanded={showFrais}
          >
            <div className="flex items-start gap-3">
              <Info size={16} className="text-[#0A2558] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm text-[#0A2558]">
                  Frais généraux — communs à toutes les filières
                </p>
                <p className="text-xs text-[#F97316] font-semibold mt-0.5">
                  ⚠️ S'ajoutent au coût de formation — non inclus dans les totaux ci-dessous
                </p>
              </div>
            </div>
            {showFrais
              ? <ChevronUp size={16} className="text-slate-400 shrink-0" />
              : <ChevronDown size={16} className="text-slate-400 shrink-0" />
            }
          </button>

          {/* Panel — hauteur auto quand ouvert */}
          <div
            className="overflow-hidden transition-all duration-300"
            style={{ maxHeight: showFrais ? '400px' : '0px' }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 px-1 pt-3">
              {fraisGeneraux.map(f => (
                <div
                  key={f.label}
                  className="bg-[#F8F9FC] border border-slate-100 rounded-xl p-3 text-center"
                >
                  <p className="font-black text-[#0A2558] text-sm">{f.montant}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tarifs bâtiment ── */}
        <h3 className="text-center font-bold text-[#0A2558] text-xs uppercase tracking-widest mb-6 opacity-50">
          Métiers du Bâtiment — Formation 24 mois
        </h3>
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {tarifs.map((t, i) => (
            <TarifCard key={t.genre} t={t} delay={i * 80} />
          ))}
        </div>

        {/* ── Informatique ── */}
        <div ref={refInfo2} className={`reveal ${visInfo2 ? 'visible' : ''}`}>
          <h3 className="text-center font-bold text-[#0A2558] text-xs uppercase tracking-widest mb-6 opacity-50">
            Informatique — Secrétariat & Graphisme — 12 mois
          </h3>
          <div className="max-w-2xl mx-auto">
            <div className="card overflow-hidden">
              {/* En-tête violet */}
              <div className="bg-gradient-to-r from-violet-600 to-purple-700 px-6 py-5 flex items-start justify-between text-white">
                <div>
                  <p className="font-black text-xl">Informatique</p>
                  <p className="text-white/60 text-xs mt-0.5">Secrétariat & Graphisme · 1 an</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-2xl leading-none">150 000</p>
                  <p className="text-white/60 text-xs">F CFA total</p>
                </div>
              </div>

              <div className="p-5 grid sm:grid-cols-3 gap-4">
                {/* Frais généraux informatique */}
                <div className="bg-[#F8F9FC] rounded-xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                    Frais généraux
                  </p>
                  <ul className="space-y-1.5">
                    {[
                      ['Inscription',        '10 000 F'],
                      ['Uniforme',           '20 000 F'],
                      ['Tenue de sport',     '2 000 F'],
                      ['Sortie pédagogique', '10 000 F'],
                    ].map(([l, v]) => (
                      <li key={l} className="flex justify-between text-xs">
                        <span className="text-slate-500">{l}</span>
                        <span className="font-bold text-[#0A2558]">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Échéances */}
                <div className="bg-[#F8F9FC] rounded-xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                    Échéances
                  </p>
                  <ul className="space-y-1.5">
                    {[
                      ['1.', "80 000 F à l'inscription"],
                      ['2.', '50 000 F au 30 Janvier'],
                      ['3.', '20 000 F au 31 Avril'],
                    ].map(([n, l]) => (
                      <li key={n} className="flex items-start gap-1.5 text-xs text-slate-600">
                        <span className="text-violet-500 font-bold shrink-0">{n}</span>
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Diplômes */}
                <div className="bg-violet-50 rounded-xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                    Diplômes
                  </p>
                  <ul className="space-y-2 text-xs text-violet-700 font-semibold">
                    <li>CQM — État</li>
                    <li>CQP — État</li>
                    <li>AFFP — Centre</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Hébergement ── */}
        <div className="mt-10 max-w-lg mx-auto text-center">
          <div className="inline-flex items-center gap-3 bg-orange-50 border border-orange-100 rounded-2xl px-6 py-4 text-sm text-slate-700">
            🏠
            <span>
              <strong>Hébergement disponible</strong> pour apprenants éloignés :{' '}
              <span className="font-black text-[#F97316]">120 000 F CFA / an</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
