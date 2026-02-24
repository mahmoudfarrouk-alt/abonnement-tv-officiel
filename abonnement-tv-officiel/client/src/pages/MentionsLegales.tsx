import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold text-foreground mb-8">Mentions Légales</h1>
            
            <Card className="p-6 md:p-8 prose prose-sm max-w-none dark:prose-invert">
              <p className="text-muted-foreground mb-6">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">1. Éditeur du Site</h2>
              <p className="text-muted-foreground mb-4">
                Le présent site web est édité par IPTV France, société spécialisée dans les services 
                de streaming et de diffusion de contenus audiovisuels via Internet Protocol Television (IPTV).
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4">
                <li>Raison sociale : Abonnements IPTV</li>
                <li>Email : support@enoavolley.fr</li>
                <li>WhatsApp : +33 6 80 52 14 83</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">2. Hébergement</h2>
              <p className="text-muted-foreground mb-4">
                Le site est hébergé par des serveurs sécurisés situés dans l'Union Européenne, 
                conformément aux réglementations en vigueur sur la protection des données.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">3. Propriété Intellectuelle</h2>
              <p className="text-muted-foreground mb-4">
                L'ensemble des éléments constituant ce site (textes, graphismes, logiciels, images, 
                sons, plans, noms, logos, marques, créations et œuvres protégeables diverses, 
                bases de données, etc.) ainsi que le site lui-même, relèvent des législations 
                françaises et internationales sur le droit d'auteur et la propriété intellectuelle.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">4. Nature du Service</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France fournit un service technique de transmission de flux audiovisuels 
                via protocole Internet. Nous ne produisons, ne créons ni ne modifions aucun contenu. 
                Nous agissons uniquement en tant que prestataire technique.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">5. Responsabilité</h2>
              <p className="text-muted-foreground mb-4">
                IPTV France ne saurait être tenu responsable de l'utilisation qui est faite 
                de son service par les utilisateurs. Chaque utilisateur est responsable de 
                vérifier la légalité des contenus qu'il consulte dans sa juridiction.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">6. Données Personnelles</h2>
              <p className="text-muted-foreground mb-4">
                Conformément au Règlement Général sur la Protection des Données (RGPD), 
                vous disposez d'un droit d'accès, de rectification et de suppression des 
                données vous concernant. Pour exercer ces droits, contactez-nous à 
                contact@iptv-france.com.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">7. Cookies</h2>
              <p className="text-muted-foreground mb-4">
                Ce site utilise des cookies techniques nécessaires à son bon fonctionnement. 
                Ces cookies ne collectent aucune donnée personnelle à des fins commerciales.
              </p>

              <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">8. Droit Applicable</h2>
              <p className="text-muted-foreground mb-4">
                Les présentes mentions légales sont régies par le droit français. 
                En cas de litige, les tribunaux français seront seuls compétents.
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
