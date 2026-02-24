import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FadeIn } from "./AnimatedSection";

import screenshot1 from "@assets/Abonnement-IPTV-Premium-en-France-1-1_1764364701684.webp";
import screenshot2 from "@assets/Abonnement-IPTV-Premium-en-France-7-1-1_1764364701686.webp";
import screenshot3 from "@assets/Abonnement-IPTV-Premium-en-France-5-1_1764364701687.webp";
import screenshot4 from "@assets/Abonnement-IPTV-Premium-en-France-4-1_1764364701689.webp";
import screenshot5 from "@assets/Abonnement-IPTV-Premium-en-France-2-1_1764364701690.webp";
import screenshot6 from "@assets/Abonnement-IPTV-Premium-en-France-6-2_1764364701691.webp";

const screenshots = [
  { src: screenshot1, alt: "Avis client IPTV satisfait 1" },
  { src: screenshot2, alt: "Avis client IPTV satisfait 2" },
  { src: screenshot3, alt: "Avis client IPTV satisfait 3" },
  { src: screenshot4, alt: "Avis client IPTV satisfait 4" },
  { src: screenshot5, alt: "Avis client IPTV satisfait 5" },
  { src: screenshot6, alt: "Avis client IPTV satisfait 6" },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-card overflow-hidden" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <Quote className="w-6 h-6 text-primary" />
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                  Témoignages
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Avis de nos IPTV Abonnés
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl">
                Découvrez ce que nos clients pensent de notre abonnement IPTV France.
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 bg-background rounded-xl p-5 shadow-sm border"
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">4.9</div>
                <div className="flex items-center gap-0.5 my-2 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-xs text-muted-foreground font-medium">Basé sur 31k+ avis</div>
              </div>
            </motion.div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {screenshots.map((screenshot, index) => (
                  <CarouselItem
                    key={index}
                    className="pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                  >
                    <motion.div
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <Card
                        className="p-2 hover:border-primary/20 transition-all duration-300 overflow-hidden"
                        data-testid={`card-testimonial-${index}`}
                      >
                        <div className="overflow-hidden rounded-lg">
                          <motion.img
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                            src={screenshot.src}
                            alt={screenshot.alt}
                            className="w-full h-auto object-cover"
                            loading="lazy"
                          />
                        </div>
                      </Card>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0 hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="button-carousel-prev" />
              <CarouselNext className="right-0 hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="button-carousel-next" />
            </Carousel>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-center text-muted-foreground mt-10 text-lg">
            Rejoignez plus de <span className="text-primary font-semibold">31 000+ abonnés</span> satisfaits de notre service IPTV France
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
