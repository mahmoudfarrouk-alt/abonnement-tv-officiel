import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { getRecentBlogs } from "@/data/blogData";
import { getBlogImage } from "@/data/blogImages";
import AnimatedSection from "./AnimatedSection";

export default function BlogSection() {
  const recentBlogs = getRecentBlogs(3);

  return (
    <section className="py-16 md:py-24 bg-muted/30" id="blog" data-testid="section-blog">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4" data-testid="badge-blog">
              <BookOpen className="w-3 h-3 mr-1" />
              Blog & Actualités
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Guides et Conseils IPTV
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez nos articles pour tout savoir sur l'IPTV, les meilleures pratiques 
              et comment optimiser votre expérience de streaming.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {recentBlogs.map((article, index) => (
            <AnimatedSection key={article.id} delay={index * 0.1}>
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
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {article.title}
                    </h3>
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
                        <Button variant="ghost" size="sm" className="gap-1" data-testid={`button-read-blog-${article.id}`}>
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

        <AnimatedSection>
          <div className="text-center">
            <Link href="/blog">
              <Button variant="outline" size="lg" className="gap-2" data-testid="button-all-blogs">
                Voir tous les articles
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
