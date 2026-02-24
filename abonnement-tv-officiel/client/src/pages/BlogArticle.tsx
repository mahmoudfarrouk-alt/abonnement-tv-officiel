import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowLeft, ArrowRight, Share2, MessageCircle } from "lucide-react";
import { getBlogBySlug, getRecentBlogs, ContentBlock } from "@/data/blogData";
import { getBlogImage } from "@/data/blogImages";
import AnimatedSection from "@/components/AnimatedSection";

function renderContentBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={index} className="text-2xl font-bold text-foreground mt-8 mb-4">
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={index} className="text-xl font-semibold text-foreground mt-6 mb-3">
          {block.text}
        </h3>
      );
    case 'paragraph':
    default:
      return (
        <p key={index} className="text-foreground/90 mb-6 leading-relaxed">
          {block.text}
        </p>
      );
  }
}

export default function BlogArticle() {
  const params = useParams();
  const slug = params.slug as string;
  const article = getBlogBySlug(slug);
  const recentBlogs = getRecentBlogs(3).filter(a => a.slug !== slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <div className="max-w-4xl mx-auto px-4 py-24 text-center">
            <h1 className="text-2xl font-bold mb-4">Article non trouvé</h1>
            <p className="text-muted-foreground mb-8">Cet article n'existe pas ou a été supprimé.</p>
            <Link href="/blog">
              <Button>Retour au blog</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const shareUrl = `https://enoavolley.fr/blog/${article.slug}`;
  const articleImageUrl = `https://enoavolley.fr${getBlogImage(article.id)}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.h1,
    "description": article.excerpt,
    "image": articleImageUrl,
    "datePublished": article.date,
    "dateModified": article.date,
    "author": {
      "@type": "Organization",
      "name": "Abonnements IPTV France",
      "url": "https://enoavolley.fr"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Abonnements IPTV France",
      "logo": {
        "@type": "ImageObject",
        "url": "https://enoavolley.fr/favicon.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": shareUrl
    },
    "articleSection": article.category,
    "keywords": "IPTV, abonnement IPTV, IPTV France, meilleur IPTV, IPTV Smarters Pro, streaming TV"
  };

  if (typeof window !== 'undefined') {
    (window as any).__JSON_LD__ = articleJsonLd;
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Header />
      
      <main className="pt-20">
        <article className="py-12 md:py-20">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <AnimatedSection>
              <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8" data-testid="link-back-blog">
                <ArrowLeft className="w-4 h-4" />
                Retour au blog
              </Link>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="secondary">
                    {article.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {new Date(article.date).toLocaleDateString('fr-FR', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {article.readTime} de lecture
                  </div>
                </div>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight" data-testid="h1-article-title">
                  {article.h1}
                </h1>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="h-64 md:h-80 rounded-xl overflow-hidden mb-10">
                <img 
                  src={getBlogImage(article.id)} 
                  alt={article.h1}
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="prose prose-lg max-w-none mb-12">
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  {article.excerpt}
                </p>
                
                {article.content.map((block, index) => renderContentBlock(block, index))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-6 bg-primary/5 border-primary/20 mb-12">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Prêt à découvrir le meilleur IPTV ?
                    </h3>
                    <p className="text-muted-foreground">
                      Testez notre service gratuitement pendant 24h. Plus de 22 000 chaînes en qualité 4K.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Link href="/test-gratuit">
                      <Button data-testid="button-article-test">
                        Essai Gratuit
                      </Button>
                    </Link>
                    <Link href="/abonnements">
                      <Button variant="outline" data-testid="button-article-subscribe">
                        Nos Offres
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-t border-b border-border mb-12">
                <div className="text-sm text-muted-foreground">
                  Partagez cet article :
                </div>
                <div className="flex gap-2">
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(article.title + ' ' + shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="gap-2" data-testid="button-share-whatsapp">
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={() => navigator.clipboard.writeText(shareUrl)}
                    data-testid="button-share-copy"
                  >
                    <Share2 className="w-4 h-4" />
                    Copier le lien
                  </Button>
                </div>
              </div>
            </AnimatedSection>

            {recentBlogs.length > 0 && (
              <AnimatedSection delay={0.6}>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Articles similaires
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {recentBlogs.slice(0, 2).map((relatedArticle) => (
                      <motion.div
                        key={relatedArticle.id}
                        whileHover={{ y: -3 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className="p-5" data-testid={`card-related-${relatedArticle.id}`}>
                          <Badge variant="outline" className="mb-3 text-xs">
                            {relatedArticle.category}
                          </Badge>
                          <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                            {relatedArticle.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                            {relatedArticle.excerpt}
                          </p>
                          <Link href={`/blog/${relatedArticle.slug}`}>
                            <Button variant="ghost" size="sm" className="gap-1 p-0" data-testid={`button-read-related-${relatedArticle.id}`}>
                              Lire l'article
                              <ArrowRight className="w-3 h-3" />
                            </Button>
                          </Link>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            )}
          </div>
        </article>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
