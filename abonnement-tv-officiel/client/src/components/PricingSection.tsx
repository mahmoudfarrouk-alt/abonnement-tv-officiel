import PricingCard from "./PricingCard";
import { FadeIn } from "./AnimatedSection";
import { Shield, CreditCard, Zap } from "lucide-react";

const pricingPlans = [
  {
    title: "Bronze",
    duration: "3 mois",
    price: 22.99,
    originalPrice: 39.99,
    savings: "-43%",
    features: [
      "+22 000 chaînes",
      "+60 000 films et séries",
      "Qualité 4K/HD/SD",
      "Compatibilité IPTV Smarters",
      "Mises à jour gratuites",
      "Netflix, Apple et plus",
      "AntiFreeze 10.0",
      "TV en Replay",
      "Assistance 24/7",
    ],
  },
  {
    title: "Silver",
    duration: "6 mois",
    price: 34.99,
    originalPrice: 54.99,
    savings: "-36%",
    features: [
      "+22 000 chaînes",
      "+100 000 films et séries",
      "Qualité SD/HD/4K",
      "Compatibilité totale",
      "Mises à jour gratuites",
      "Netflix, Disney, Apple et plus",
      "AntiFreeze 10.0",
      "TV en Replay",
      "Assistance 24/7",
    ],
  },
  {
    title: "Gold",
    duration: "12 mois",
    price: 44.99,
    originalPrice: 64.99,
    isPopular: true,
    savings: "-31%",
    features: [
      "+22 000 chaînes",
      "+160 000 films et séries",
      "Qualité SD/HD/4K/8K",
      "Compatibilité totale",
      "Mises à jour gratuites",
      "Netflix, Disney, Apple et plus",
      "AntiFreeze 10.0",
      "TV en Replay",
      "Assistance 24/7",
    ],
  },
  {
    title: "Diamond",
    duration: "24 mois",
    price: 74.99,
    originalPrice: 89.99,
    savings: "-17%",
    features: [
      "+22 000 chaînes",
      "+160 000 films et séries",
      "Qualité SD/HD/4K/8K",
      "Compatibilité totale",
      "Mises à jour gratuites",
      "Netflix, Disney, Apple et plus",
      "AntiFreeze 10.0",
      "TV en Replay",
      "Assistance VIP 24/7",
    ],
  },
];

const trustBadges = [
  { icon: Shield, text: "Paiement 100% Sécurisé" },
  { icon: Zap, text: "Activation Instantanée" },
  { icon: CreditCard, text: "Plusieurs modes de paiement" },
];

export default function PricingSection() {
  return (
    <section className="py-16 md:py-24 bg-background" data-testid="section-pricing">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn>
          <div className="text-center mb-4">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider bg-primary/10 px-4 py-1.5 rounded-full">
              Nos Offres IPTV
            </span>
          </div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Choisissez le forfait IPTV qui vous convient
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des forfaits IPTV flexibles, en HD/4K/8K, compatibles avec tous les appareils. 
              Profitez du meilleur du streaming avec notre abonnement IPTV France.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={plan.duration} {...plan} index={index} />
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-2 text-muted-foreground">
                <badge.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
