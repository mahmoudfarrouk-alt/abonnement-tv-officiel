import { useState } from "react";
import { FadeIn } from "./AnimatedSection";
import { HelpCircle, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Qu'est-ce qu'un abonnement IPTV ?",
    answer:
      "Un abonnement IPTV (Internet Protocol Television) vous permet de regarder des chaînes TV et du contenu VOD via internet. Notre service offre plus de 22 000 chaînes internationales en qualité 4K, accessibles sur tous vos appareils.",
  },
  {
    question: "Comment installer IPTV sur ma Smart TV ?",
    answer:
      "L'installation est simple ! Téléchargez l'application IPTV Smarters Pro ou Smart IPTV depuis le store de votre TV, puis entrez vos identifiants de connexion. Nous fournissons un guide détaillé avec votre abonnement.",
  },
  {
    question: "Quels appareils sont compatibles avec IPTV Smarters Pro ?",
    answer:
      "IPTV Smarters Pro est compatible avec Android, iOS, Smart TV (Samsung, LG), Amazon Fire Stick, Windows PC, Mac, et plus encore. Notre service fonctionne sur pratiquement tous les appareils modernes.",
  },
  {
    question: "Le service IPTV est-il stable ?",
    answer:
      "Oui ! Nous garantissons une disponibilité de 99.9%. Nos serveurs sont optimisés pour la France et l'Europe, offrant une connexion stable et rapide sans interruptions.",
  },
  {
    question: "Comment puis-je payer mon abonnement ?",
    answer:
      "Nous acceptons les cartes bancaires (Visa, Mastercard), PayPal, et les crypto-monnaies. Tous les paiements sont sécurisés et confidentiels.",
  },
  {
    question: "Proposez-vous un essai gratuit ?",
    answer:
      "Oui ! Nous offrons un test gratuit de 24 heures pour que vous puissiez essayer notre service avant de vous engager. Remplissez simplement le formulaire sur notre page Test Gratuit.",
  },
  {
    question: "Combien d'appareils peuvent utiliser mon abonnement ?",
    answer:
      "Tous nos forfaits incluent 1 connexion simultanée. Vous pouvez utiliser votre abonnement sur n'importe quel appareil compatible, mais sur un seul appareil à la fois.",
  },
  {
    question: "Offrez-vous un support client ?",
    answer:
      "Absolument ! Notre équipe de support est disponible 24/7 via WhatsApp et email. Nous répondons rapidement à toutes vos questions et problèmes techniques.",
  },
];

function FAQItem({ faq, index, isOpen, onToggle }: { 
  faq: { question: string; answer: string }; 
  index: number; 
  isOpen: boolean; 
  onToggle: () => void;
}) {
  return (
    <div
      className="bg-background rounded-xl px-6 border hover:border-primary/20 transition-colors duration-200"
      data-testid={`accordion-faq-${index}`}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left font-semibold text-foreground hover:no-underline text-base"
        aria-expanded={isOpen}
      >
        <span>{faq.question}</span>
        <ChevronDown 
          className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="text-muted-foreground pb-5 leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="sr-only" aria-hidden="false">
        <p>{faq.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 bg-card" data-testid="section-faq">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <FadeIn>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Questions Fréquentes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tout ce que vous devez savoir sur les meilleurs abonnements IPTV en France.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </FadeIn>

        <div className="seo-content" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
          <h3>FAQ IPTV - Questions et Réponses</h3>
          {faqs.map((faq, index) => (
            <div key={index}>
              <h4>{faq.question}</h4>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer
                }
              }))
            })
          }}
        />
      </div>
    </section>
  );
}
