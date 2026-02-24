import { Card } from "@/components/ui/card";
import { Check, Award, Headphones, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn, SlideInLeft, SlideInRight, StaggerContainer, StaggerItem } from "./AnimatedSection";

const stats = [
  { value: "100%", label: "Qualité IPTV", icon: TrendingUp },
  { value: "31k+", label: "Abonnés Satisfaits", icon: Award },
  { value: "22k+", label: "Chaînes TV", icon: null },
  { value: "4.9", label: "Note Google", icon: null },
];

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-card" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SlideInLeft>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              Meilleur abonnement IPTV premium
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Abonnements IPTV France : Fiabilité, qualité 4K et activation immédiate
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
              Sur Abonnements IPTV France, trouvez votre abonnement IPTV au meilleur rapport qualité-prix. 
              Notre IPTV abonnement dédié au marché français offre des chaînes, films et séries en HD/8K, 
              un service France IPTV stable et un support 7j/7.
            </p>
            
            <div className="space-y-4">
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-4 flex items-start gap-4 hover:border-primary/30 transition-colors" data-testid="card-about-premium">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Meilleur abonnement IPTV premium</h3>
                    <p className="text-sm text-muted-foreground">
                      Packs optimisés pour IPTV France : large sélection de chaînes FR/UE/UK/USA/AF, 
                      VOD mise à jour et compatibilité multi-appareils.
                    </p>
                  </div>
                </Card>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-4 flex items-start gap-4 hover:border-green-500/30 transition-colors" data-testid="card-about-support">
                  <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Headphones className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Travail garanti & support</h3>
                    <p className="text-sm text-muted-foreground">
                      Activation rapide, assistance en français et garantie de disponibilité 
                      pour chaque France IPTV abonnement.
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>

            <div className="mt-6 space-y-3">
              {[
                "Profitez d'un abonnement IPTV stable avec une image HD/8K dès aujourd'hui !",
                "Rejoignez nos milliers d'IPTV abonnés satisfaits !"
              ].map((text, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <span>{text}</span>
                </motion.div>
              ))}
            </div>
          </SlideInLeft>

          <SlideInRight>
            <StaggerContainer className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <StaggerItem key={index}>
                  <motion.div whileHover={{ y: -4, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="p-6 text-center hover:border-primary/30 transition-colors duration-300">
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                        className="text-4xl md:text-5xl font-bold text-primary mb-2"
                      >
                        {stat.value}
                      </motion.div>
                      <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                    </Card>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
