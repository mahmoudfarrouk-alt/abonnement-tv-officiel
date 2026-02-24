import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";

export default function DMCA() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold text-foreground mb-8">
              Politique DMCA
            </h1>
            
            <Card className="p-6 md:p-8 prose prose-sm max-w-none dark:prose-invert">
              <p className="text-muted-foreground mb-6">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-8">
                <p className="text-foreground font-semibold mb-2">Avertissement Important</p>
                <p className="text-muted-foreground text-sm">
                  IPTV France ne produit, ne crée, ni ne modifie aucun contenu audiovisuel. 
                  Nous fournissons uniquement un service technique de transmission de flux IPTV. 
                  Nous respectons les droits de propriété intellectuelle et répondons promptement 
                  à toute notification valide de violation.
                </p>
              </div>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. Engagement de Conformité</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France s'engage à respecter les dispositions du Digital Millennium Copyright 
                Act (DMCA) et les lois européennes relatives à la propriété intellectuelle. 
                Nous prenons très au sérieux toute réclamation concernant des violations 
                présumées de droits d'auteur.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. Nature de Notre Service</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France agit en tant que prestataire de service technique. Nous :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Ne produisons aucun contenu original</li>
                <li>Ne modifions pas les flux transmis</li>
                <li>Ne stockons pas de contenu protégé par le droit d'auteur</li>
                <li>Agissons uniquement comme intermédiaire technique</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. Procédure de Notification</h2>
              <p className="text-muted-foreground mb-4">
                Si vous êtes titulaire de droits d'auteur et estimez qu'un contenu accessible 
                via notre service viole vos droits, veuillez nous envoyer une notification 
                DMCA comprenant les éléments suivants :
              </p>
              <ol className="list-decimal pl-6 text-muted-foreground mb-4">
                <li>
                  <strong>Identification de l'œuvre protégée :</strong> Description claire 
                  de l'œuvre dont vous détenez les droits.
                </li>
                <li>
                  <strong>Identification du contenu litigieux :</strong> URL ou description 
                  précise permettant de localiser le contenu présumé en infraction.
                </li>
                <li>
                  <strong>Coordonnées du plaignant :</strong> Nom, adresse, numéro de 
                  téléphone et adresse email.
                </li>
                <li>
                  <strong>Déclaration de bonne foi :</strong> Déclaration attestant que 
                  vous estimez de bonne foi que l'utilisation du contenu n'est pas autorisée.
                </li>
                <li>
                  <strong>Déclaration d'exactitude :</strong> Déclaration sous peine de 
                  parjure que les informations fournies sont exactes et que vous êtes 
                  autorisé à agir au nom du titulaire des droits.
                </li>
                <li>
                  <strong>Signature :</strong> Signature physique ou électronique du 
                  titulaire des droits ou de son représentant autorisé.
                </li>
              </ol>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Envoi des Notifications</h2>
              <p className="text-muted-foreground mb-4">
                Les notifications DMCA doivent être envoyées à :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Email : dmca@enoavolley.fr</li>
                <li>Objet : Notification DMCA - [Nom de l'œuvre]</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">5. Traitement des Notifications</h2>
              <p className="text-muted-foreground mb-4">
                À réception d'une notification DMCA valide :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Nous examinerons la demande dans les meilleurs délais</li>
                <li>Si la notification est valide, nous prendrons les mesures appropriées</li>
                <li>Nous pourrons être amenés à contacter le fournisseur du flux concerné</li>
                <li>Nous documenterons la procédure pour notre conformité légale</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">6. Contre-notification</h2>
              <p className="text-muted-foreground mb-4">
                Si vous estimez qu'un contenu a été retiré par erreur, vous pouvez soumettre 
                une contre-notification comprenant :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Votre signature physique ou électronique</li>
                <li>Identification du contenu retiré et son emplacement d'origine</li>
                <li>Déclaration sous peine de parjure que le retrait était une erreur</li>
                <li>Vos coordonnées complètes</li>
                <li>Consentement à la juridiction compétente</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">7. Politique de Récidive</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France se réserve le droit de résilier, à sa seule discrétion, 
                les comptes des utilisateurs qui violent de manière répétée les droits 
                de propriété intellectuelle de tiers.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">8. Avertissement aux Utilisateurs</h2>
              <p className="text-muted-foreground mb-4">
                En utilisant notre service, vous reconnaissez et acceptez que :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Vous êtes responsable de l'utilisation que vous faites du service</li>
                <li>Vous devez respecter les lois de votre pays concernant le streaming</li>
                <li>IPTV France n'est pas responsable de l'utilisation illégale du service</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">9. Contact</h2>
              <p className="text-muted-foreground mb-4">
                Pour toute question concernant cette politique DMCA :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Email général : support@enoavolley.fr</li>
                <li>Email DMCA : dmca@enoavolley.fr</li>
              </ul>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
