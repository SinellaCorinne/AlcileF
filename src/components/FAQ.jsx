import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const faqs = [
  {
    q: 'Quel niveau scolaire faut-il pour s\'inscrire ?',
    r: 'Le centre accepte les niveaux CEP, BEPC, BAC et plus. L\'âge minimum est de 14 ans. Pas besoin d\'un niveau élevé pour les filières bâtiment — la motivation et la volonté d\'apprendre sont les qualités les plus importantes.',
  },
  {
    q: 'Peut-on payer la scolarité en plusieurs fois ?',
    r: 'Oui. Les frais de formation sont répartis en 3 versements : un à l\'inscription, un au 30 Janvier, et un au 31 Mars. Des arrangements peuvent être discutés directement au secrétariat.',
  },
  {
    q: 'Y a-t-il un hébergement disponible ?',
    r: 'Oui. Le centre dispose de 22 places d\'hébergement pour les apprenants qui viennent de loin. Le coût est de 120 000 F CFA par an. Contactez le secrétariat pour réserver une place.',
  },
  {
    q: 'Les diplômes sont-ils reconnus par l\'État ?',
    r: 'Absolument. Le CQM (Certificat de Qualification aux Métiers) et le CQP (Certificat de Qualification Professionnelle) sont des diplômes d\'État délivrés par le Ministère des Enseignements Secondaire, Technique et de la Formation Professionnelle du Bénin. Le centre est agréé et site officiel d\'examen.',
  },
  {
    q: 'Quelle est la durée des formations ?',
    r: 'Les 6 filières bâtiment (Électricité, Plomberie, Froid & Climatisation, Génie Civil, Peinture & Décoration, Menuiserie Bois & Aluminium) durent chacune 24 mois. La filière Informatique / Secrétariat & Graphisme dure 12 mois.',
  },
  {
    q: 'Est-ce qu\'il y a des stages en entreprise ?',
    r: 'Oui. Chaque apprenant effectue 2 mois de stage professionnel par an au cours de sa formation, dans une entreprise ou une structure partenaire du centre. Ce stage est encadré conjointement par le centre et l\'entreprise d\'accueil, et constitue une partie essentielle de la formation pratique.',
  },
  {
    q: 'Les filles peuvent-elles s\'inscrire dans les filières bâtiment ?',
    r: 'Oui, toutes les filières sont ouvertes aux garçons et aux filles. Le centre encourage particulièrement les filles à rejoindre les métiers du bâtiment, avec une réduction de 10 % sur la scolarité qui leur est accordée.',
  },
  {
    q: 'Quand a lieu la prochaine rentrée ?',
    r: 'Le centre organise deux rentrées par an : en janvier (4 janvier) et en septembre (1er septembre). Les inscriptions sont ouvertes en continu. Contactez le secrétariat ou remplissez le formulaire en ligne pour réserver votre place.',
  },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  const [ref, visible]  = useInView();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} border border-slate-100 rounded-2xl overflow-hidden bg-white hover:shadow-sm transition-all`}
      style={{ transitionDelay: `${(index % 4) * 60}ms` }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors"
        aria-expanded={open}
      >
        <span className="font-semibold text-[#0A2558] text-sm leading-relaxed pr-4">{faq.q}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${open ? 'bg-[#F97316] text-white' : 'bg-slate-100 text-slate-500'}`}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-64' : 'max-h-0'}`}>
        <p className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
          {faq.r}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [refTitle, visTitle] = useInView();

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="wrap">

        <div ref={refTitle} className={`text-center mb-14 reveal ${visTitle ? 'visible' : ''}`}>
          <p className="eyebrow">FAQ</p>
          <h2 className="title">
            Questions <span>fréquentes</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Tout ce qu'il faut savoir avant de s'inscrire.
            Une autre question ? Contactez-nous directement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-3 max-w-5xl mx-auto">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm mb-4">Votre question n'est pas dans la liste ?</p>
          <a
            href="https://wa.me/22901974629​05"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Nous écrire sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
