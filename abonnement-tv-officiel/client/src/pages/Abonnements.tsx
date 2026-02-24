import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PricingCard from "@/components/PricingCard";
import { Card } from "@/components/ui/card";
import { Check, Shield, Zap, Headphones, Globe, Tv, RefreshCw } from "lucide-react";

const pricingPlans = [
  {
    title: "Bronze",
    duration: "3 mois",
    price: 22.99,
    originalPrice: 39.99,
    savings: "-43%",
    features: [
      "+22 000 chaînes offertes",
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

const features = [
  {
    icon: Globe,
    title: "+22 000 Chaînes",
    description: "Accédez à des chaînes du monde entier : France, Europe, Afrique, Moyen-Orient, et plus.",
  },
  {
    icon: Tv,
    title: "Qualité 4K Ultra HD",
    description: "Profitez d'une qualité d'image exceptionnelle sur tous vos écrans.",
  },
  {
    icon: Zap,
    title: "Connexion Stable",
    description: "Serveurs optimisés pour la France avec 99.9% de disponibilité garantie.",
  },
  {
    icon: Shield,
    title: "Sécurisé",
    description: "Connexion sécurisée et données protégées. Paiement crypté.",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Notre équipe est disponible jour et nuit via WhatsApp et email.",
  },
  {
    icon: RefreshCw,
    title: "Mises à Jour",
    description: "Liste des chaînes mise à jour régulièrement sans action de votre part.",
  },
];

export default function Abonnements() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Les Meilleurs Abonnements IPTV France 2025 - Qualité 4K
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Découvrez les meilleurs abonnements IPTV fiables en France. 
                Tous nos forfaits incluent IPTV Smarters Pro compatible avec tous les appareils et boîtier IPTV.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {pricingPlans.map((plan) => (
                <PricingCard key={plan.duration} {...plan} />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="p-6" data-testid={`card-feature-${index}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="max-w-5xl mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              Comparatif des Forfaits IPTV
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse" data-testid="table-comparison">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-semibold text-foreground">Caractéristiques</th>
                    <th className="text-center py-4 px-4 font-semibold text-foreground">Bronze (3 mois)</th>
                    <th className="text-center py-4 px-4 font-semibold text-foreground">Silver (6 mois)</th>
                    <th className="text-center py-4 px-4 font-semibold text-foreground bg-primary/10">Gold (12 mois)</th>
                    <th className="text-center py-4 px-4 font-semibold text-foreground">Diamond (24 mois)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Prix", "22.99€", "34.99€", "44.99€", "74.99€"],
                    ["Nombre de chaînes", "+22 000", "+22 000", "+22 000", "+22 000"],
                    ["Films et séries", "+60 000", "+100 000", "+160 000", "+160 000"],
                    ["Qualité vidéo", "4K/HD/SD", "SD/HD/4K", "SD/HD/4K/8K", "SD/HD/4K/8K"],
                    ["IPTV Smarters Pro", true, true, true, true],
                    ["Netflix, Disney+", "Netflix, Apple", "Netflix, Disney, Apple", "Netflix, Disney, Apple", "Netflix, Disney, Apple"],
                    ["AntiFreeze 10.0", true, true, true, true],
                    ["TV en Replay", true, true, true, true],
                    ["Mises à jour gratuites", true, true, true, true],
                    ["Assistance", "24/7", "24/7", "24/7", "VIP 24/7"],
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-border">
                      <td className="py-4 px-4 text-foreground font-medium">{row[0]}</td>
                      {[1, 2, 3, 4].map((col) => (
                        <td
                          key={col}
                          className={`text-center py-4 px-4 ${col === 3 ? "bg-primary/5" : ""}`}
                        >
                          {typeof row[col] === "boolean" ? (
                            row[col] ? (
                              <Check className="w-5 h-5 text-primary mx-auto" />
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )
                          ) : (
                            <span className="text-muted-foreground">{row[col]}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
