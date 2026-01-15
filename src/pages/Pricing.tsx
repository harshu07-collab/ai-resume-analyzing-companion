import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingCard from "@/components/pricing/PricingCard";
import { Check } from "lucide-react";

const Pricing = () => {
    const plans = [
        {
            name: "Free",
            price: "₹0",
            period: "forever",
            description: "Perfect for getting started with resume analysis",
            features: [
                "1 resume scan",
                "Basic AI feedback",
                "ATS score preview",
                "1 job search",
                "Email support",
            ],
            buttonText: "Get Started Free",
            buttonLink: "/signup",
        },
        {
            name: "Silver",
            price: "₹199",
            period: "month",
            description: "Best for active job seekers",
            features: [
                "Unlimited resume scans",
                "Advanced AI feedback",
                "Full ATS score analysis",
                "Unlimited job searches",
                "Skill gap analysis",
                "Resume history",
                "Priority email support",
            ],
            isPopular: true,
            buttonText: "Start Silver Plan",
            buttonLink: "/signup?plan=silver",
        },
        {
            name: "Pro",
            price: "₹499",
            period: "month",
            description: "For professionals who want the best",
            features: [
                "Everything in Silver",
                "AI resume rewrite",
                "Interview preparation",
                "Cover letter generator",
                "LinkedIn optimization",
                "1-on-1 career coaching",
                "24/7 priority support",
            ],
            buttonText: "Start Pro Plan",
            buttonLink: "/signup?plan=pro",
        },
    ];

    const faqs = [
        {
            question: "Can I cancel my subscription anytime?",
            answer:
                "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.",
        },
        {
            question: "Is my resume data secure?",
            answer:
                "Absolutely! We use industry-standard encryption to protect your data. Your resume is never shared with third parties.",
        },
        {
            question: "What payment methods do you accept?",
            answer:
                "We accept all major credit/debit cards, UPI, net banking, and popular wallets through our secure payment gateway.",
        },
        {
            question: "Can I upgrade or downgrade my plan?",
            answer:
                "Yes, you can change your plan at any time. When upgrading, you'll be charged the prorated difference.",
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="pt-20">
                {/* Header */}
                <section className="py-16 md:py-24 bg-background">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center max-w-3xl mx-auto"
                        >
              <span className="text-primary font-medium text-sm uppercase tracking-wider mb-4 block">
                Pricing
              </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                                Simple, Transparent Pricing
                            </h1>
                            <p className="text-lg text-muted-foreground">
                                Choose the plan that fits your job search needs. Start free and upgrade
                                anytime.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Pricing Cards */}
                <section className="py-12 bg-card">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {plans.map((plan, index) => (
                                <PricingCard key={plan.name} {...plan} delay={index * 0.1} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Comparison */}
                <section className="py-24 bg-background">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center max-w-3xl mx-auto mb-12"
                        >
                            <h2 className="text-3xl font-bold text-foreground mb-4">
                                All Plans Include
                            </h2>
                            <p className="text-muted-foreground">
                                Every plan comes with these essential features to boost your job search.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {[
                                "Secure data encryption",
                                "Mobile-friendly access",
                                "PDF & DOCX support",
                                "Real-time analysis",
                                "Export results",
                                "Job tracking",
                                "Email notifications",
                                "Regular updates",
                            ].map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="flex items-center gap-3"
                                >
                                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-primary" />
                                    </div>
                                    <span className="text-foreground">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQs */}
                <section className="py-24 bg-card">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center max-w-3xl mx-auto mb-12"
                        >
                            <h2 className="text-3xl font-bold text-foreground mb-4">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-muted-foreground">
                                Got questions? We've got answers.
                            </p>
                        </motion.div>

                        <div className="max-w-3xl mx-auto space-y-6">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="bg-background rounded-xl p-6 border border-border"
                                >
                                    <h3 className="text-lg font-semibold text-foreground mb-2">
                                        {faq.question}
                                    </h3>
                                    <p className="text-muted-foreground">{faq.answer}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Pricing;
