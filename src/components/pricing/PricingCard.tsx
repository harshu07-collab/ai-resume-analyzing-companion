import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

interface PricingCardProps {
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    isPopular?: boolean;
    buttonText: string;
    buttonLink: string;
    delay?: number;
}

const PricingCard = ({
                         name,
                         price,
                         period,
                         description,
                         features,
                         isPopular = false,
                         buttonText,
                         buttonLink,
                         delay = 0,
                     }: PricingCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -8 }}
            className={`relative bg-card rounded-2xl border ${
                isPopular ? "border-primary shadow-xl scale-105" : "border-border"
            } p-8 flex flex-col`}
        >
            {isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <Sparkles className="w-4 h-4" />
                        Most Popular
                    </div>
                </div>
            )}

            <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{name}</h3>
                <p className="text-muted-foreground text-sm">{description}</p>
            </div>

            <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{price}</span>
                <span className="text-muted-foreground">/{period}</span>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-foreground text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            <Button
                asChild
                variant={isPopular ? "default" : "outline"}
                className="w-full"
                size="lg"
            >
                <Link to={buttonLink}>{buttonText}</Link>
            </Button>
        </motion.div>
    );
};

export default PricingCard;
