import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Check, Clock, Shield, Tv } from "lucide-react";

const devices = [
  { value: "android", label: "Android (Smartphone/Tablette)" },
  { value: "ios", label: "iPhone / iPad" },
  { value: "smarttv", label: "Smart TV (Samsung/LG)" },
  { value: "firestick", label: "Amazon Fire Stick" },
  { value: "pc", label: "PC / Mac" },
  { value: "mag", label: "MAG / Formuler" },
  { value: "autre", label: "Autre appareil" },
];

const benefits = [
  {
    icon: Clock,
    title: "24 Heures d'Essai",
    description: "Testez notre service pendant 24 heures complètes.",
  },
  {
    icon: Tv,
    title: "Accès Complet",
    description: "Accédez à toutes les chaînes et fonctionnalités.",
  },
  {
    icon: Shield,
    title: "Sans Engagement",
    description: "Aucune carte bancaire requise pour l'essai.",
  },
];

export default function TestGratuit() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    appareil: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom || !formData.email || !formData.appareil) {
      toast({
        title: "Formulaire incomplet",
        description: "Veuillez remplir tous les champs.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    const deviceLabel = devices.find(d => d.value === formData.appareil)?.label || formData.appareil;

    const message = `Bonjour, je souhaite demander un essai gratuit IPTV 24h.\n\n` +
      `Nom : ${formData.nom}\n` +
      `Email : ${formData.email}\n` +
      `Appareil : ${deviceLabel}\n\n` +
      `Merci de m'envoyer mes identifiants de test.`;

    const whatsappUrl = `https://wa.me/33680521483?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    toast({
      title: "Redirection vers WhatsApp",
      description: "Envoyez le message WhatsApp pour recevoir vos identifiants de test.",
    });

    setFormData({ nom: "", email: "", appareil: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Essai Gratuit : Abonnement IPTV Fiable en 4K - France IPTV 2025
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Testez notre France IPTV abonnement pendant 24h sans engagement.
                Expérience TV 4K compatible avec tous les appareils via IPTV Smarters Pro.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <Card className="p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Demander un Test Gratuit
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nom">Nom complet</Label>
                      <Input
                        id="nom"
                        placeholder="Votre nom"
                        value={formData.nom}
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        data-testid="input-nom"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Adresse email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        data-testid="input-email"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="appareil">Type d'appareil</Label>
                      <Select
                        value={formData.appareil}
                        onValueChange={(value) => setFormData({ ...formData, appareil: value })}
                      >
                        <SelectTrigger data-testid="select-appareil">
                          <SelectValue placeholder="Sélectionnez votre appareil" />
                        </SelectTrigger>
                        <SelectContent>
                          {devices.map((device) => (
                            <SelectItem key={device.value} value={device.value}>
                              {device.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={isSubmitting}
                      data-testid="button-submit-test"
                    >
                      {isSubmitting ? "Envoi en cours..." : "Demander l'Essai Gratuit"}
                    </Button>
                  </form>

                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    En soumettant ce formulaire, vous acceptez nos{" "}
                    <a href="/cgu" className="text-primary hover:underline">
                      conditions d'utilisation
                    </a>.
                  </p>
                </Card>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Ce que vous obtenez avec l'essai gratuit :
                </h3>

                {benefits.map((benefit, index) => (
                  <Card key={index} className="p-4" data-testid={`card-benefit-${index}`}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{benefit.title}</h4>
                        <p className="text-sm text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}

                <Card className="p-6 bg-primary/5 border-primary/20">
                  <h4 className="font-semibold text-foreground mb-4">
                    Inclus dans votre essai :
                  </h4>
                  <ul className="space-y-2">
                    {[
                      "+22 000 chaînes TV internationales",
                      "Qualité 4K Ultra HD",
                      "VOD et séries disponibles",
                      "Support technique inclus",
                      "Compatible tous appareils",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
