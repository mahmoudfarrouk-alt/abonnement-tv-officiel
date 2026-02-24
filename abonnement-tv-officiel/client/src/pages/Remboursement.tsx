import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";

export default function Remboursement() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold text-foreground mb-8">
              Politique de Remboursement
            </h1>
            
            <Card className="p-6 md:p-8 prose prose-sm max-w-none dark:prose-invert">
              <p className="text-muted-foreground mb-6">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. Politique Générale</h2>
              <p className="text-muted-foreground mb-4">
                Chez IPTV France, nous nous engageons à fournir un service de qualité. 
                Cette politique de remboursement définit les conditions dans lesquelles 
                un remboursement peut être accordé.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. Essai Gratuit</h2>
              <p className="text-muted-foreground mb-4">
                Nous offrons un essai gratuit de 24 heures pour permettre aux clients 
                de tester notre service avant tout engagement. Cet essai donne accès à 
                l'ensemble des fonctionnalités du service.
              </p>
              <p className="text-muted-foreground mb-4">
                <strong>Nous recommandons vivement de profiter de l'essai gratuit avant 
                tout achat afin de vérifier la compatibilité avec vos appareils et la 
                qualité du service.</strong>
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. Conditions de Remboursement</h2>
              <p className="text-muted-foreground mb-4">
                Un remboursement peut être accordé dans les cas suivants :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>
                  <strong>Problème technique majeur :</strong> Si le service ne fonctionne 
                  pas du tout sur vos appareils et que notre équipe technique ne parvient 
                  pas à résoudre le problème dans les 48 heures.
                </li>
                <li>
                  <strong>Double facturation :</strong> En cas de facturation en double 
                  par erreur technique.
                </li>
                <li>
                  <strong>Non-activation :</strong> Si votre abonnement n'a pas été activé 
                  dans les 24 heures suivant le paiement.
                </li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Exclusions</h2>
              <p className="text-muted-foreground mb-4">
                Aucun remboursement ne sera accordé dans les cas suivants :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Changement d'avis après activation du service</li>
                <li>Problèmes liés à votre connexion Internet personnelle</li>
                <li>Incompatibilité avec un appareil non mentionné dans nos appareils compatibles</li>
                <li>Violation des conditions générales d'utilisation</li>
                <li>Utilisation abusive du service (partage de compte, revente, etc.)</li>
                <li>Demande effectuée plus de 7 jours après l'achat</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">5. Procédure de Demande</h2>
              <p className="text-muted-foreground mb-4">
                Pour demander un remboursement :
              </p>
              <ol className="list-decimal pl-6 text-muted-foreground mb-4">
                <li>Contactez notre support via WhatsApp ou email</li>
                <li>Fournissez votre email d'inscription et numéro de commande</li>
                <li>Décrivez précisément le problème rencontré</li>
                <li>Permettez à notre équipe technique d'essayer de résoudre le problème</li>
                <li>Si le problème persiste, votre demande sera évaluée</li>
              </ol>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">6. Délai de Traitement</h2>
              <p className="text-muted-foreground mb-4">
                Les demandes de remboursement sont traitées dans un délai de 3 à 7 jours 
                ouvrables. Le remboursement sera effectué via le même mode de paiement 
                utilisé lors de l'achat.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">7. Remboursement Partiel</h2>
              <p className="text-muted-foreground mb-4">
                Dans certains cas, un remboursement partiel peut être proposé au prorata 
                de la période non utilisée, notamment pour les abonnements de longue durée 
                (6 ou 12 mois).
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">8. Contact</h2>
              <p className="text-muted-foreground mb-4">
                Pour toute question concernant notre politique de remboursement :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Email : support@enoavolley.fr</li>
                <li>WhatsApp : +33 6 80 52 14 83</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                Notre équipe s'engage à traiter votre demande avec professionnalisme et équité.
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
