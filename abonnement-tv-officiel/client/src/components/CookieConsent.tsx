import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Cookie, X } from "lucide-react";
import { Link } from "wouter";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", "all");
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    setIsVisible(false);
  };

  const acceptEssential = () => {
    localStorage.setItem("cookie-consent", "essential");
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    setIsVisible(false);
  };

  const declineAll = () => {
    localStorage.setItem("cookie-consent", "none");
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          data-testid="cookie-consent-banner"
        >
          <div className="max-w-4xl mx-auto bg-background border border-border rounded-xl shadow-xl p-4 md:p-6">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex w-12 h-12 bg-primary/10 rounded-xl items-center justify-center flex-shrink-0">
                <Cookie className="w-6 h-6 text-primary" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    Nous utilisons des cookies
                  </h3>
                  <button
                    onClick={declineAll}
                    className="text-muted-foreground hover:text-foreground transition-colors p-1"
                    data-testid="button-cookie-close"
                    aria-label="Fermer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">
                  Nous utilisons des cookies pour améliorer votre expérience sur notre site, 
                  analyser le trafic et personnaliser le contenu. En cliquant sur "Tout accepter", 
                  vous consentez à l'utilisation de tous les cookies. Consultez notre{" "}
                  <Link 
                    href="/confidentialite" 
                    className="text-primary hover:underline"
                    data-testid="link-cookie-privacy"
                  >
                    Politique de Confidentialité
                  </Link>{" "}
                  pour plus d'informations.
                </p>
                
                <div className="flex flex-wrap gap-2">
                  <Button
                    onClick={acceptAll}
                    className="flex-1 sm:flex-none"
                    data-testid="button-cookie-accept-all"
                  >
                    Tout accepter
                  </Button>
                  <Button
                    onClick={acceptEssential}
                    variant="outline"
                    className="flex-1 sm:flex-none"
                    data-testid="button-cookie-essential"
                  >
                    Essentiels uniquement
                  </Button>
                  <Button
                    onClick={declineAll}
                    variant="ghost"
                    className="flex-1 sm:flex-none"
                    data-testid="button-cookie-decline"
                  >
                    Refuser
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
