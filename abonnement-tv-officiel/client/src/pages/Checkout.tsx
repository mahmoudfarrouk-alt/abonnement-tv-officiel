import { useLocation, Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, ShieldCheck, MessageCircle, Clock, Zap, ArrowLeft, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface Plan {
  title: string;
  duration: string;
  price: number;
  originalPrice: number;
  isPopular?: boolean;
  features: string[];
}

const plans: Record<string, Plan> = {
  "3-mois": {
    title: "Bronze",
    duration: "3 mois",
    price: 22.99,
    originalPrice: 39.99,
    features: [
      "+22 000 chaînes",
      "+60 000 films et séries",
      "Qualité 4K/HD/SD",
      "Compatibilité IPTV Smarters",
      "Assistance 24/7",
    ],
  },
  "6-mois": {
    title: "Silver",
    duration: "6 mois",
    price: 34.99,
    originalPrice: 54.99,
    features: [
      "+22 000 chaînes",
      "+100 000 films et séries",
      "Qualité SD/HD/4K",
      "Compatibilité totale",
      "Assistance 24/7",
    ],
  },
  "12-mois": {
    title: "Gold",
    duration: "12 mois",
    price: 44.99,
    originalPrice: 64.99,
    isPopular: true,
    features: [
      "+22 000 chaînes",
      "+160 000 films et séries",
      "Qualité SD/HD/4K/8K",
      "Compatibilité totale",
      "Assistance 24/7",
    ],
  },
  "24-mois": {
    title: "Diamond",
    duration: "24 mois",
    price: 74.99,
    originalPrice: 89.99,
    features: [
      "+22 000 chaînes",
      "+160 000 films et séries",
      "Qualité SD/HD/4K/8K",
      "Compatibilité totale",
      "Assistance VIP 24/7",
    ],
  },
};

export default function Checkout() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] || "");
  const planKey = params.get("plan") || "12-mois";
  const plan = plans[planKey as keyof typeof plans] || plans["12-mois"];

  const WHATSAPP_LINK = "https://api.whatsapp.com/send/?phone=33680521483&text=Bonjour, je souhaite commander l'abonnement " + plan.title + " (" + plan.duration + ") à " + plan.price + "€";

  const savings = plan.originalPrice - plan.price;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link href="/abonnements" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors" data-testid="link-back-abonnements">
              <ArrowLeft className="w-4 h-4" />
              Retour aux abonnements
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 dark:text-green-400 px-4 py-2 rounded-full mb-4">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Activation instantanée</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Finaliser Votre Commande
            </h1>
            <p className="text-muted-foreground text-lg">
              Plus qu'une étape pour profiter de votre abonnement IPTV
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 md:p-8 relative overflow-hidden">
                {plan.isPopular && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-primary text-primary-foreground px-4 py-1 text-xs font-medium flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Populaire
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{plan.title}</h2>
                    <p className="text-muted-foreground">{plan.duration}</p>
                  </div>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400">
                    -{Math.round((savings / plan.originalPrice) * 100)}%
                  </Badge>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg text-muted-foreground line-through">
                      {plan.originalPrice}€
                    </span>
                    <span className="text-5xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-xl text-muted-foreground">€</span>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                    Vous économisez {savings.toFixed(2)}€
                  </p>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total à payer</span>
                    <span className="text-2xl text-primary">{plan.price}€</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <Card className="p-6 border-green-500/30 bg-green-500/5">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  Commander via WhatsApp
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Cliquez sur le bouton ci-dessous pour nous contacter directement sur WhatsApp et finaliser votre commande.
                </p>

                <motion.a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    className="w-full py-7 text-lg bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20"
                    data-testid="button-whatsapp-checkout"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Commander Maintenant
                  </Button>
                </motion.a>
              </Card>

              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4 text-center">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Activation</p>
                  <p className="text-xs text-muted-foreground">Sous 5 minutes</p>
                </Card>
                <Card className="p-4 text-center">
                  <ShieldCheck className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Paiement</p>
                  <p className="text-xs text-muted-foreground">100% Sécurisé</p>
                </Card>
              </div>

              <Card className="p-5 bg-muted/30">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Garantie Satisfaction
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Votre abonnement sera activé sous 5 minutes après confirmation du paiement. Support disponible 24/7.
                    </p>
                  </div>
                </div>
              </Card>

              <div className="text-center text-sm text-muted-foreground pt-2">
                <p>
                  En commandant, vous acceptez nos{" "}
                  <Link href="/cgu" className="text-primary hover:underline">
                    CGU
                  </Link>{" "}
                  et notre{" "}
                  <Link href="/confidentialite" className="text-primary hover:underline">
                    Politique de Confidentialité
                  </Link>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
