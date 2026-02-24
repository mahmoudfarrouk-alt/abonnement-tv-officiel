import { Card } from "@/components/ui/card";
import { Smartphone, Monitor, Layers, Users } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "./AnimatedSection";

const features = [
  {
    icon: Smartphone,
    title: "Compatibilité avec Tous Vos Appareils",
    description: "Abonnement IPTV France vous offre une solution complète et flexible. Compatible avec Android, iOS, Smart TV, PC, Mac et Box IPTV.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Monitor,
    title: "Qualité de Diffusion HD & 4K Ultra Fluide",
    description: "Profitez d'une diffusion exceptionnelle en HD et 8K. Nos serveurs optimisés garantissent une image claire, sans coupures ni latence.",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    icon: Layers,
    title: "Interface Moderne et Ergonomique",
    description: "Une interface simple, moderne et intuitive. Trouvez vos chaînes, explorez vos films et séries en quelques secondes.",
    color: "bg-green-500/10 text-green-500",
  },
  {
    icon: Users,
    title: "Mode Multi-Écran et Expérience Familiale",
    description: "Partagez votre service IPTV sur plusieurs écrans en même temps. Idéal pour les familles.",
    color: "bg-orange-500/10 text-orange-500",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-background" data-testid="section-features">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Fonctionnalités
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Fonctionnalités Clés de notre service IPTV
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez pourquoi notre abonnement IPTV France est le choix préféré de milliers d'utilisateurs.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Card 
                  className="p-6 h-full hover:border-primary/20 transition-all duration-300"
                  data-testid={`card-feature-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                      className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${feature.color.split(" ")[0]}`}
                    >
                      <feature.icon className={`w-7 h-7 ${feature.color.split(" ")[1]}`} />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
