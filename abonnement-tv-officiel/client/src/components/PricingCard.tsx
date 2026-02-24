import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PricingCardProps {
  title: string;
  duration: string;
  price: number;
  originalPrice?: number;
  features: string[];
  isPopular?: boolean;
  savings?: string;
  index?: number;
}

export default function PricingCard({
  title,
  duration,
  price,
  originalPrice,
  features,
  isPopular = false,
  savings,
  index = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card
          className={cn(
            "relative p-6 md:p-8 flex flex-col transition-all duration-300 overflow-visible",
            isPopular
              ? "border-primary border-2 shadow-xl shadow-primary/10"
              : "hover:border-primary/30 hover:shadow-lg"
          )}
          data-testid={`card-pricing-${duration}`}
        >
          {isPopular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge className="px-4 py-1.5 text-sm shadow-lg flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Le Plus Populaire
              </Badge>
            </div>
          )}

          {savings && (
            <Badge
              variant="secondary"
              className="absolute -top-3 right-4 bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
            >
              {savings}
            </Badge>
          )}

          <div className="text-center mb-6 pt-2">
            <h3 className="text-xl font-bold text-foreground mb-1" data-testid={`text-plan-title-${duration}`}>
              {title}
            </h3>
            <p className="text-muted-foreground text-sm">{duration}</p>
          </div>

          <div className="text-center mb-8">
            {originalPrice && (
              <span className="text-lg text-muted-foreground line-through mr-2">
                {originalPrice}€
              </span>
            )}
            <div className="inline-flex items-baseline">
              <span className="text-5xl font-bold text-foreground" data-testid={`text-price-${duration}`}>
                {price}
              </span>
              <span className="text-xl font-semibold text-muted-foreground ml-1">€</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Paiement unique</p>
          </div>

          <ul className="space-y-3 mb-8 flex-grow">
            {features.map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + idx * 0.05 }}
                className="flex items-start gap-3"
              >
                <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-muted-foreground text-sm">{feature}</span>
              </motion.li>
            ))}
          </ul>

          <Link href={`/checkout?plan=${duration.replace(" ", "-")}`}>
            <Button
              className={cn(
                "w-full py-6 text-base font-semibold transition-all duration-300",
                isPopular
                  ? "shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                  : ""
              )}
              variant={isPopular ? "default" : "outline"}
              data-testid={`button-commander-${duration}`}
            >
              Commander Maintenant
            </Button>
          </Link>
        </Card>
      </motion.div>
    </motion.div>
  );
}
