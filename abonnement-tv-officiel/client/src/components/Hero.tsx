import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Play, Zap, Shield, Headphones, Star } from "lucide-react";
import { motion } from "framer-motion";
import heroBackground from "@assets/3542463_1764361112069.jpg";

export default function Hero() {
  return (
    <section
      className="relative min-h-[700px] md:min-h-[800px] flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${heroBackground})` }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 10, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5 mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <span className="text-white/90 text-sm font-medium">Service IPTV #1 en France 2025</span>
          <div className="flex items-center gap-0.5 ml-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Meilleur Abonnement IPTV France 2025 - IPTV Smarters Pro 4K
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-primary bg-clip-text text-transparent">
            Expérience TV Compatible avec Tous les Appareils
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Profitez du meilleur abonnement IPTV en France avec plus de{" "}
          <span className="text-white font-semibold">22 000 chaînes</span>,{" "}
          films et séries en qualité{" "}
          <span className="text-white font-semibold">4K/8K</span>.{" "}
          IPTV stable, activation immédiate et support 24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link href="/abonnements">
            <Button
              size="lg"
              className="text-lg px-8 py-6 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              data-testid="button-commander-hero"
            >
              <Play className="w-5 h-5 mr-2" />
              Acheter Maintenant
            </Button>
          </Link>
          <Link href="/test-gratuit">
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 transition-all duration-300"
              data-testid="button-test-gratuit-hero"
            >
              Essai Gratuit 24h
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: Zap, title: "IPTV Stable", desc: "99.9% de disponibilité", id: "stability" },
            { icon: Shield, title: "Qualité 4K/8K", desc: "Image Ultra HD", id: "quality" },
            { icon: Headphones, title: "Support 24/7", desc: "Assistance 7j/7", id: "support" },
          ].map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-4 cursor-default"
              data-testid={`feature-${feature.id}`}
            >
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-white font-semibold">{feature.title}</p>
                <p className="text-white/60 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
