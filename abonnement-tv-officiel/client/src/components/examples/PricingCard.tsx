import PricingCard from "../PricingCard";

export default function PricingCardExample() {
  return (
    <PricingCard
      title="Abonnement 12 Mois"
      duration="12 mois"
      price={49}
      originalPrice={79}
      isPopular={true}
      savings="-38%"
      features={[
        "+22 000 chaînes TV",
        "Qualité 4K Ultra HD",
        "VOD & Séries inclus",
        "1 appareil",
        "Support 24/7",
        "Mise à jour automatique",
      ]}
    />
  );
}
