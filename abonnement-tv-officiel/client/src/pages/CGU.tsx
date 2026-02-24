import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";

export default function CGU() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold text-foreground mb-8">
              Conditions Générales d'Utilisation
            </h1>
            
            <Card className="p-6 md:p-8 prose prose-sm max-w-none dark:prose-invert">
              <p className="text-muted-foreground mb-6">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 1 - Objet</h2>
              <p className="text-muted-foreground mb-4">
                Les présentes Conditions Générales d'Utilisation (CGU) ont pour objet de définir 
                les modalités et conditions d'utilisation des services proposés par IPTV France, 
                ainsi que de définir les droits et obligations des parties dans ce cadre.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 2 - Description du Service</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France propose un service technique de transmission de flux IPTV permettant 
                aux utilisateurs d'accéder à des contenus audiovisuels via Internet. Le service 
                inclut l'accès à des chaînes de télévision et des contenus à la demande (VOD).
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 3 - Accès au Service</h2>
              <p className="text-muted-foreground mb-4">
                L'accès au service est réservé aux personnes majeures ou disposant de l'autorisation 
                parentale. L'utilisateur s'engage à fournir des informations exactes lors de son 
                inscription et à maintenir ces informations à jour.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 4 - Abonnements et Paiement</h2>
              <p className="text-muted-foreground mb-4">
                Les abonnements sont proposés selon différentes formules (1, 3, 6 ou 12 mois). 
                Le paiement s'effectue en une seule fois à la souscription. Les tarifs sont 
                indiqués en euros, toutes taxes comprises.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 5 - Utilisation du Service</h2>
              <p className="text-muted-foreground mb-4">
                L'utilisateur s'engage à utiliser le service conformément aux lois en vigueur 
                et aux présentes CGU. Il est interdit de :
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Partager ses identifiants de connexion avec des tiers</li>
                <li>Revendre ou redistribuer le service</li>
                <li>Enregistrer ou télécharger les contenus diffusés</li>
                <li>Utiliser le service à des fins commerciales non autorisées</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 6 - Responsabilité</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France s'engage à fournir un service de qualité mais ne peut garantir 
                une disponibilité permanente du service. L'utilisateur reconnaît que des 
                interruptions peuvent survenir pour des raisons techniques ou de maintenance.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 7 - Propriété Intellectuelle</h2>
              <p className="text-muted-foreground mb-4">
                L'utilisateur reconnaît que les contenus diffusés via le service sont protégés 
                par des droits de propriété intellectuelle. L'accès au service ne confère aucun 
                droit de propriété sur ces contenus.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 8 - Résiliation</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France se réserve le droit de résilier l'abonnement d'un utilisateur en cas 
                de non-respect des présentes CGU, sans préavis ni indemnité. L'utilisateur peut 
                résilier son abonnement à tout moment sans remboursement au prorata.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 9 - Protection des Données</h2>
              <p className="text-muted-foreground mb-4">
                Les données personnelles collectées sont traitées conformément au RGPD. 
                Pour plus d'informations, consultez notre Politique de Confidentialité.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 10 - Modification des CGU</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France se réserve le droit de modifier les présentes CGU à tout moment. 
                Les utilisateurs seront informés des modifications par email ou notification 
                sur le site.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Article 11 - Droit Applicable</h2>
              <p className="text-muted-foreground mb-4">
                Les présentes CGU sont régies par le droit français. Tout litige relatif à 
                leur interprétation ou leur exécution relève de la compétence exclusive des 
                tribunaux français.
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
