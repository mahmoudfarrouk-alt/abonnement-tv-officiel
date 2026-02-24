import { Link } from "wouter";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, BookOpen, Search } from "lucide-react";
import { blogArticles } from "@/data/blogData";
import { getBlogImage } from "@/data/blogImages";
import AnimatedSection from "@/components/AnimatedSection";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(blogArticles.map(a => a.category)));

  const filteredArticles = blogArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Blog IPTV - Guides et Actualités",
    "description": "Tous nos conseils pour profiter au maximum de votre abonnement IPTV. Installation, configuration, astuces et comparatifs.",
    "url": "https://enoavolley.fr/blog",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": blogArticles.map((article, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://enoavolley.fr/blog/${article.slug}`,
        "name": article.title
      }))
    }
  };

  if (typeof window !== 'undefined') {
    (window as any).__JSON_LD__ = blogJsonLd;
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <Header />
      
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/10 to-background">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <AnimatedSection>
              <div className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">
                  <BookOpen className="w-3 h-3 mr-1" />
                  Blog IPTV
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                  Les Meilleurs Abonnements IPTV 2025 : Guides et Comparatifs
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Découvrez France IPTV abonnement, IPTV Smarters Pro et les meilleurs services IPTV compatibles 4K. 
                  Guides d'installation pour tous les appareils et boîtier IPTV.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un article..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-blog"
                  />
                </div>
                <div className="flex gap-2 flex-wrap justify-center">
                  <Button
                    variant={selectedCategory === null ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(null)}
                    data-testid="button-filter-all"
                  >
                    Tous
                  </Button>
                  {categories.map(category => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      data-testid={`button-filter-${category.toLowerCase()}`}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article, index) => (
                <AnimatedSection key={article.id} delay={index * 0.05}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="overflow-hidden h-full flex flex-col" data-testid={`card-blog-${article.id}`}>
                      <div className="h-48 overflow-hidden">
                        <img 
                          src={getBlogImage(article.id)} 
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {article.readTime}
                          </div>
                        </div>
                        <h2 className="font-semibold text-foreground mb-2 line-clamp-2">
                          {article.title}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {new Date(article.date).toLocaleDateString('fr-FR', { 
                              day: 'numeric', 
                              month: 'short', 
                              year: 'numeric' 
                            })}
                          </div>
                          <Link href={`/blog/${article.slug}`}>
                            <Button variant="ghost" size="sm" className="gap-1" data-testid={`button-read-${article.id}`}>
                              Lire
                              <ArrowRight className="w-3 h-3" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Aucun article trouvé.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
