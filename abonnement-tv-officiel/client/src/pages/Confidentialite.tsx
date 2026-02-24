import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";

export default function Confidentialite() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold text-foreground mb-8">
              Politique de Confidentialité
            </h1>
            
            <Card className="p-6 md:p-8 prose prose-sm max-w-none dark:prose-invert">
              <p className="text-muted-foreground mb-6">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. Introduction</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France s'engage à protéger la vie privée de ses utilisateurs conformément 
                au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique 
                et Libertés. Cette politique décrit comment nous collectons, utilisons et protégeons 
                vos données personnelles.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. Données Collectées</h2>
              <p className="text-muted-foreground mb-4">
                Nous collectons les données suivantes :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li><strong>Données d'identification :</strong> nom, prénom, adresse email</li>
                <li><strong>Données de connexion :</strong> adresse IP, logs de connexion</li>
                <li><strong>Données de paiement :</strong> informations nécessaires au traitement des paiements (via notre prestataire sécurisé)</li>
                <li><strong>Données techniques :</strong> type d'appareil, navigateur, système d'exploitation</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. Finalités du Traitement</h2>
              <p className="text-muted-foreground mb-4">
                Vos données sont utilisées pour :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Fournir et gérer votre abonnement IPTV</li>
                <li>Traiter vos paiements de manière sécurisée</li>
                <li>Assurer le support client</li>
                <li>Améliorer nos services</li>
                <li>Respecter nos obligations légales</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Base Légale du Traitement</h2>
              <p className="text-muted-foreground mb-4">
                Le traitement de vos données repose sur :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>L'exécution du contrat d'abonnement</li>
                <li>Votre consentement explicite</li>
                <li>Nos intérêts légitimes (amélioration du service, sécurité)</li>
                <li>Nos obligations légales</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">5. Durée de Conservation</h2>
              <p className="text-muted-foreground mb-4">
                Vos données sont conservées pendant la durée de votre abonnement, puis archivées 
                pendant une durée de 3 ans après la fin de la relation commerciale, conformément 
                aux obligations légales.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">6. Partage des Données</h2>
              <p className="text-muted-foreground mb-4">
                Vos données peuvent être partagées avec :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Nos prestataires de paiement sécurisés</li>
                <li>Nos hébergeurs (serveurs situés dans l'UE)</li>
                <li>Les autorités compétentes en cas d'obligation légale</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                Nous ne vendons jamais vos données à des tiers.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">7. Vos Droits</h2>
              <p className="text-muted-foreground mb-4">
                Conformément au RGPD, vous disposez des droits suivants :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
                <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données</li>
                <li><strong>Droit à la limitation :</strong> limiter le traitement de vos données</li>
                <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">8. Exercer Vos Droits</h2>
              <p className="text-muted-foreground mb-4">
                Pour exercer vos droits, contactez-nous à : support@enoavolley.fr
              </p>
              <p className="text-muted-foreground mb-4">
                Nous répondrons à votre demande dans un délai maximum de 30 jours.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">9. Sécurité des Données</h2>
              <p className="text-muted-foreground mb-4">
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées 
                pour protéger vos données contre tout accès non autorisé, perte ou destruction :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Chiffrement SSL/TLS de toutes les communications</li>
                <li>Stockage sécurisé des données</li>
                <li>Accès restreint aux données personnelles</li>
                <li>Surveillance continue des systèmes</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">10. Cookies</h2>
              <p className="text-muted-foreground mb-4">
                Ce site utilise uniquement des cookies techniques essentiels au fonctionnement 
                du service. Ces cookies ne collectent pas de données personnelles à des fins 
                publicitaires.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">11. Contact</h2>
              <p className="text-muted-foreground mb-4">
                Pour toute question concernant cette politique de confidentialité :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Email : support@enoavolley.fr</li>
                <li>WhatsApp : +33 6 80 52 14 83</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">12. Réclamation</h2>
              <p className="text-muted-foreground mb-4">
                Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire 
                une réclamation auprès de la CNIL (Commission Nationale de l'Informatique et 
                des Libertés) : www.cnil.fr
              </p>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
