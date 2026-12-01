import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const infoItems = [
  {
    icon: Phone,
    label: 'Téléphone',
    lines: ['+229 01 97 46 29 05', '+229 01 44 42 95 40'],
    href: 'tel:+22901974629​05',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['alcileservicebtp06@gmail.com'],
    href: 'mailto:alcileservicebtp06@gmail.com',
    color: 'bg-orange-50 text-[#F97316]',
  },
  {
    icon: MapPin,
    label: 'Adresse',
    lines: ['Abomey-Calavi / Ouédo', 'Cité Boni Yayi, Villa 69 L 4'],
    href: 'https://www.google.com/maps/place/FORMATION+PROFESSIONNELLE+DES+M%C3%89TIERS+DE+B%C3%82TIMENT+ALCILE+SERVICE+FORMATION/@6.458559,2.279249,17z',
    color: 'bg-green-50 text-green-600',
    external: true,
  },
  {
    icon: Clock,
    label: 'Horaires',
    lines: ['Lundi — Vendredi', '7 h 00 → 17 h 30'],
    color: 'bg-purple-50 text-purple-600',
  },
];

const filieres = [
  'Électricité générale',
  'Froid & Climatisation',
  'Plomberie générale',
  'Génie Civil — Maçonnerie & Carrelage',
  'Peinture & Décoration',
  'Informatique — Secrétariat & Graphisme',
];

export default function Contact() {
  const [form, setForm]       = useState({ nom: '', tel: '', email: '', filiere: '', message: '' });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const [refTitle, visTitle] = useInView();
  const [refLeft, visLeft]   = useInView();
  const [refRight, visRight] = useInView();

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    const subject = encodeURIComponent(
      `Demande inscription — ${form.filiere || 'Filière non précisée'}`
    );
    const body = encodeURIComponent(
      `Nom : ${form.nom}\nTéléphone : ${form.tel}\nEmail : ${form.email}\nFilière : ${form.filiere}\n\nMessage :\n${form.message}`
    );
    window.location.href = `mailto:alcileservicebtp06@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => { setLoading(false); setSent(true); }, 1000);
  };

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="wrap">

        {/* Header */}
        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">Contact</p>
          <h2 className="title">
            Prendre <span>contact</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Une question, une inscription, une visite ? Nous répondons rapidement.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 xl:gap-16">

          {/* ── Left panel ── */}
          <div ref={refLeft} className={`lg:col-span-2 space-y-4 reveal-left ${visLeft ? 'visible' : ''}`}>

            {infoItems.map(({ icon: Icon, label, lines, href, color, external }) => (
              <div
                key={label}
                className="flex items-start gap-4 bg-[#F8F9FC] border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-all"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="font-bold text-[#0A2558] text-sm mb-1">{label}</p>
                  {lines.map(l =>
                    href ? (
                      <a
                        key={l}
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="block text-slate-500 text-sm hover:text-[#F97316] transition-colors"
                      >
                        {l}
                      </a>
                    ) : (
                      <p key={l} className="text-slate-500 text-sm">{l}</p>
                    )
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp */}
            <a
              href="https://wa.me/22901974629​05"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold rounded-2xl py-4 hover:bg-[#1db954] transition-colors shadow-lg"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Nous écrire sur WhatsApp
            </a>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <iframe
                title="Localisation ALCILE"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1982!2d2.2792399!3d6.4585569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1024a7003a87f1af%3A0x86d9837c26248075!2sFORMATION%20PROFESSIONNELLE%20DES%20M%C3%89TIERS%20DE%20B%C3%82TIMENT%20ALCILE%20SERVICE%20FORMATION!5e0!3m2!1sfr!2sbj!4v1700000000000!5m2!1sfr!2sbj"
                width="100%"
                height="190"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* ── Form ── */}
          <div ref={refRight} className={`lg:col-span-3 reveal-right ${visRight ? 'visible' : ''}`}>
            <div className="bg-[#F8F9FC] border border-slate-100 rounded-3xl p-8 md:p-10">
              <h3 className="font-black text-[#0A2558] text-xl mb-1">Formulaire de pré-inscription</h3>
              <p className="text-slate-400 text-sm mb-8">
                Remplissez ce formulaire et nous vous recontacterons dans les 24 h.
              </p>

              {sent ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <p className="font-black text-[#0A2558] text-lg">Message envoyé !</p>
                  <p className="text-slate-400 text-sm mt-2 max-w-xs">
                    Votre client mail va s'ouvrir. Nous vous répondrons très rapidement.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn btn-primary mt-6"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="nom">Nom complet *</label>
                      <input
                        id="nom" name="nom" type="text" required
                        value={form.nom} onChange={handleChange}
                        placeholder="Jean ADJONOU"
                        className="input"
                      />
                    </div>
                    <div>
                      <label htmlFor="tel">Téléphone *</label>
                      <input
                        id="tel" name="tel" type="tel" required
                        value={form.tel} onChange={handleChange}
                        placeholder="+229 …"
                        className="input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email">Email (optionnel)</label>
                    <input
                      id="email" name="email" type="email"
                      value={form.email} onChange={handleChange}
                      placeholder="votre@email.com"
                      className="input"
                    />
                  </div>

                  <div>
                    <label htmlFor="filiere">Filière souhaitée *</label>
                    <select
                      id="filiere" name="filiere" required
                      value={form.filiere} onChange={handleChange}
                      className="input appearance-none"
                    >
                      <option value="">— Choisir une filière —</option>
                      {filieres.map(f => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message">Message ou question</label>
                    <textarea
                      id="message" name="message" rows={4}
                      value={form.message} onChange={handleChange}
                      placeholder="Posez vos questions ici…"
                      className="input resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Envoi…
                      </span>
                    ) : (
                      <>
                        <Send size={15} />
                        Envoyer ma demande
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
