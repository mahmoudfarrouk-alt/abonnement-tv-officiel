import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Mail, MessageCircle, Clock, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+33 6 80 52 14 83",
    description: "Réponse rapide sous 15 minutes",
    href: "https://api.whatsapp.com/send/?phone=33680521483",
  },
  {
    icon: Mail,
    title: "Email",
    value: "support@enoavolley.fr",
    description: "Réponse sous 24 heures",
    href: "mailto:support@enoavolley.fr",
  },
  {
    icon: Clock,
    title: "Horaires",
    value: "24h/24 - 7j/7",
    description: "Support disponible en permanence",
    href: null,
  },
  {
    icon: MapPin,
    title: "Service",
    value: "France & Europe",
    description: "Service disponible dans toute l'Europe",
    href: null,
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message envoyé !",
        description: "Nous vous répondrons dans les plus brefs délais.",
      });
      setFormData({ nom: "", email: "", sujet: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom || !formData.email || !formData.sujet || !formData.message) {
      toast({
        title: "Formulaire incomplet",
        description: "Veuillez remplir tous les champs.",
        variant: "destructive",
      });
      return;
    }

    mutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Contactez-Nous
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Notre équipe est disponible 24h/24 pour répondre à toutes vos questions
                concernant nos services IPTV.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <Card className="p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Envoyez-nous un Message
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nom">Nom complet</Label>
                        <Input
                          id="nom"
                          placeholder="Votre nom"
                          value={formData.nom}
                          onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                          data-testid="input-contact-nom"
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
                          data-testid="input-contact-email"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sujet">Sujet</Label>
                      <Input
                        id="sujet"
                        placeholder="Le sujet de votre message"
                        value={formData.sujet}
                        onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                        data-testid="input-contact-sujet"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Votre message..."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        data-testid="input-contact-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={mutation.isPending}
                      data-testid="button-submit-contact"
                    >
                      {mutation.isPending ? "Envoi en cours..." : "Envoyer le Message"}
                    </Button>
                  </form>
                </Card>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Informations de Contact
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {contactInfo.map((info, index) => (
                    <Card key={index} className="p-4" data-testid={`card-contact-${index}`}>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">{info.title}</h4>
                          {info.href ? (
                            <a
                              href={info.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline text-sm"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-foreground text-sm">{info.value}</p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">{info.description}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <Card className="p-6 bg-primary text-primary-foreground">
                  <h4 className="font-semibold mb-2">Support Prioritaire WhatsApp</h4>
                  <p className="text-primary-foreground/80 text-sm mb-4">
                    Pour une réponse immédiate, contactez-nous directement sur WhatsApp.
                    Notre équipe répond en moins de 15 minutes.
                  </p>
                  <a
                    href="https://api.whatsapp.com/send/?phone=33680521483"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="secondary"
                      className="w-full"
                      data-testid="button-whatsapp-contact"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Ouvrir WhatsApp
                    </Button>
                  </a>
                </Card>

                <Card className="p-6">
                  <h4 className="font-semibold text-foreground mb-4">FAQ Rapide</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="text-muted-foreground">
                      <strong className="text-foreground">Délai de réponse :</strong> Sous 15 minutes via WhatsApp
                    </li>
                    <li className="text-muted-foreground">
                      <strong className="text-foreground">Activation :</strong> Immédiate après paiement
                    </li>
                    <li className="text-muted-foreground">
                      <strong className="text-foreground">Support technique :</strong> Configuration à distance possible
                    </li>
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
