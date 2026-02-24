import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import PricingSection from "@/components/PricingSection";
import FeaturesSection from "@/components/FeaturesSection";
import DeviceCompatibility from "@/components/DeviceCompatibility";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <PricingSection />
        <FeaturesSection />
        <DeviceCompatibility />
        <Testimonials />
        <BlogSection />
        <FAQ />
        
        <section className="py-16 md:py-24 bg-primary" data-testid="section-cta-final">
          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Prêt à Profiter du Meilleur Abonnement IPTV en France ?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Commandez votre IPTV abonnement France maintenant et rejoignez nos milliers d'IPTV abonnés satisfaits !
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/abonnements">
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8 py-6"
                  data-testid="button-commander-final"
                >
                  Voir les Abonnements
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/test-gratuit">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  data-testid="button-test-final"
                >
                  Essai Gratuit 24h
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
