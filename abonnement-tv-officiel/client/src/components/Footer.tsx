import { Link } from "wouter";
import { Mail, MessageCircle, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import logoImage from "@assets/generated_images/modern_iptv_streaming_logo.png";

const footerLinks = {
  services: [
    { label: "Abonnements", href: "/abonnements" },
    { label: "Test Gratuit", href: "/test-gratuit" },
    { label: "Installation", href: "/installation" },
  ],
  legal: [
    { label: "Mentions Légales", href: "/mentions-legales" },
    { label: "CGU", href: "/cgu" },
    { label: "Politique de Confidentialité", href: "/confidentialite" },
    { label: "Remboursement", href: "/remboursement" },
    { label: "DMCA", href: "/dmca" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/#faq" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-background" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <img 
                src={logoImage} 
                alt="Abonnements IPTV" 
                className="w-11 h-11 rounded-xl object-cover"
              />
              <span className="text-xl font-bold">Abonnements IPTV</span>
            </Link>
            <p className="text-background/70 text-sm mb-5 leading-relaxed">
              Les meilleurs abonnements IPTV en France. Qualité 4K, plus de 22 000 chaînes, support 24/7.
            </p>
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-background/70 text-sm ml-1">4.9/5</span>
            </div>
            <div className="flex items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://api.whatsapp.com/send/?phone=33680521483"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center hover:bg-green-500/30 transition-colors"
                data-testid="link-whatsapp-footer"
              >
                <MessageCircle className="w-5 h-5 text-green-400" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:support@enoavolley.fr"
                className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                data-testid="link-email-footer"
              >
                <Mail className="w-5 h-5 text-primary" />
              </motion.a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-5 text-lg">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-5 text-lg">Légal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-5 text-lg">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-background/5 rounded-xl">
              <p className="text-sm text-background/70 mb-2">Besoin d'aide ?</p>
              <a
                href="https://api.whatsapp.com/send/?phone=33680521483"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 font-medium text-sm hover:text-green-300 transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Contactez-nous sur WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 py-6">
          <p className="text-center text-background/50 text-sm">
            © {new Date().getFullYear()} Abonnements IPTV France. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
