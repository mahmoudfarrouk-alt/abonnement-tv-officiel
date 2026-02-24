import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Smartphone, Tv, Tablet, Monitor, Flame, Apple, Play } from "lucide-react";

const installationGuides = [
  {
    id: "smarters",
    name: "IPTV Smarters Pro",
    icon: Play,
    steps: [
      "Téléchargez IPTV Smarters Pro depuis le Play Store, App Store ou le site officiel.",
      "Ouvrez l'application et sélectionnez \"Login with Xtream Codes API\".",
      "Entrez vos identifiants de connexion (fournis par email après achat) :",
      "URL du serveur : Fourni dans votre email de confirmation",
      "Nom d'utilisateur : Votre nom d'utilisateur",
      "Mot de passe : Votre mot de passe",
      "Cliquez sur \"Ajouter Utilisateur\" pour vous connecter.",
      "Profitez de plus de 10 000 chaînes en qualité 4K !",
    ],
  },
  {
    id: "smarttv",
    name: "Smart TV (Samsung/LG)",
    icon: Tv,
    steps: [
      "Accédez au store de votre Smart TV (Samsung Apps ou LG Content Store).",
      "Recherchez \"Smart IPTV\" ou \"IPTV Smarters\".",
      "Téléchargez et installez l'application.",
      "Ouvrez l'application et notez l'adresse MAC affichée.",
      "Rendez-vous sur le site de l'application et entrez votre liste M3U.",
      "Ou utilisez la méthode Xtream Codes avec vos identifiants.",
      "Redémarrez l'application pour charger les chaînes.",
      "Votre IPTV est maintenant configuré sur votre Smart TV !",
    ],
  },
  {
    id: "android",
    name: "Android (Smartphone/Tablette)",
    icon: Smartphone,
    steps: [
      "Ouvrez le Google Play Store sur votre appareil Android.",
      "Recherchez \"IPTV Smarters Pro\" ou \"TiviMate\".",
      "Téléchargez et installez l'application de votre choix.",
      "Lancez l'application et choisissez \"Xtream Codes API\".",
      "Entrez vos identifiants de connexion fournis par email.",
      "Attendez le chargement de la liste des chaînes.",
      "Organisez vos chaînes favorites si souhaité.",
      "Profitez de votre IPTV partout avec vous !",
    ],
  },
  {
    id: "ios",
    name: "iPhone / iPad",
    icon: Apple,
    steps: [
      "Ouvrez l'App Store sur votre iPhone ou iPad.",
      "Recherchez \"IPTV Smarters\" ou \"GSE Smart IPTV\".",
      "Téléchargez et installez l'application.",
      "Ouvrez l'application et accédez aux paramètres.",
      "Sélectionnez \"Ajouter une playlist\" puis \"API Xtream Codes\".",
      "Entrez l'URL du serveur, votre nom d'utilisateur et mot de passe.",
      "Sauvegardez et attendez le chargement.",
      "Vos chaînes IPTV sont maintenant disponibles sur iOS !",
    ],
  },
  {
    id: "firestick",
    name: "Amazon Fire Stick",
    icon: Flame,
    steps: [
      "Sur votre Fire Stick, allez dans Paramètres > Ma Fire TV > Options pour développeurs.",
      "Activez \"Applications de sources inconnues\".",
      "Téléchargez l'application \"Downloader\" depuis l'Amazon Appstore.",
      "Ouvrez Downloader et entrez l'URL de IPTV Smarters Pro.",
      "Téléchargez et installez l'APK.",
      "Lancez IPTV Smarters Pro depuis vos applications.",
      "Entrez vos identifiants Xtream Codes.",
      "Profitez de l'IPTV sur votre Fire Stick !",
    ],
  },
  {
    id: "tivimate",
    name: "TiviMate",
    icon: Monitor,
    steps: [
      "Téléchargez TiviMate depuis le Google Play Store ou APK.",
      "Lancez l'application et sélectionnez \"Ajouter une playlist\".",
      "Choisissez \"Xtream Codes\" comme type de playlist.",
      "Entrez l'URL du serveur fourni dans votre email.",
      "Ajoutez votre nom d'utilisateur et mot de passe.",
      "Cliquez sur \"Suivant\" pour valider la connexion.",
      "Personnalisez l'interface selon vos préférences.",
      "TiviMate offre une expérience IPTV premium !",
    ],
  },
  {
    id: "pc",
    name: "PC / Mac",
    icon: Tablet,
    steps: [
      "Téléchargez VLC Media Player depuis le site officiel.",
      "Installez VLC sur votre ordinateur Windows ou Mac.",
      "Ouvrez VLC et allez dans Média > Ouvrir un flux réseau.",
      "Collez l'URL M3U fournie dans votre email de confirmation.",
      "Cliquez sur \"Lire\" pour commencer le streaming.",
      "Alternative : Utilisez IPTV Smarters pour Windows/Mac.",
      "Téléchargez depuis le site officiel et installez.",
      "Connectez-vous avec vos identifiants Xtream Codes.",
    ],
  },
];

export default function Installation() {
  const [selectedGuide, setSelectedGuide] = useState("smarters");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                IPTV Smarters Pro : Compatible avec Tous les Appareils et Boîtier IPTV
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Guide d'installation IPTV compatible Smart TV, Fire Stick, Android, iOS et boîtier IPTV.
                Profitez d'une expérience TV 4K sur tous les appareils avec notre abonnement IPTV fiable.
              </p>
            </div>

            <Tabs value={selectedGuide} onValueChange={setSelectedGuide} className="w-full">
              <div className="overflow-x-auto mb-8">
                <TabsList className="inline-flex w-auto min-w-full md:w-full md:grid md:grid-cols-7 gap-2 bg-card p-2 h-auto">
                  {installationGuides.map((guide) => (
                    <TabsTrigger
                      key={guide.id}
                      value={guide.id}
                      className="flex flex-col items-center gap-2 py-3 px-4 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap"
                      data-testid={`tab-${guide.id}`}
                    >
                      <guide.icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{guide.name}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {installationGuides.map((guide) => (
                <TabsContent key={guide.id} value={guide.id}>
                  <Card className="p-6 md:p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                        <guide.icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground">
                          Installer IPTV sur {guide.name}
                        </h2>
                        <p className="text-muted-foreground">
                          Guide étape par étape pour configurer votre IPTV
                        </p>
                      </div>
                    </div>

                    <ol className="space-y-4">
                      {guide.steps.map((step, index) => (
                        <li
                          key={index}
                          className="flex gap-4 items-start"
                          data-testid={`step-${guide.id}-${index}`}
                        >
                          <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                            {index + 1}
                          </span>
                          <p className="text-foreground pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-8 p-4 bg-card rounded-lg border border-border">
                      <p className="text-sm text-muted-foreground">
                        <strong>Besoin d'aide ?</strong> Notre équipe de support est disponible 24/7 
                        via WhatsApp pour vous accompagner dans l'installation.
                      </p>
                    </div>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center">
                <h3 className="font-semibold text-foreground mb-2">Application Recommandée</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  IPTV Smarters Pro est l'application la plus stable et complète pour profiter de votre IPTV.
                </p>
                <Button variant="outline" className="w-full" data-testid="button-download-smarters">
                  Télécharger IPTV Smarters
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <h3 className="font-semibold text-foreground mb-2">Support Technique</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Notre équipe peut configurer votre appareil à distance si nécessaire.
                </p>
                <Button variant="outline" className="w-full" data-testid="button-contact-support">
                  Contacter le Support
                </Button>
              </Card>

              <Card className="p-6 text-center">
                <h3 className="font-semibold text-foreground mb-2">Tutoriels Vidéo</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Consultez nos tutoriels vidéo pour une installation encore plus facile.
                </p>
                <Button variant="outline" className="w-full" data-testid="button-video-tutorials">
                  Voir les Vidéos
                </Button>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
