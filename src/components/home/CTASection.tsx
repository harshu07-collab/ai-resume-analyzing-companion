import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const CTASection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-24 bg-background relative overflow-hidden" ref={ref}>
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-chart-1/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6 }}
                    className="bg-secondary text-secondary-foreground rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 bg-secondary-foreground/10 px-4 py-2 rounded-full text-sm font-medium mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        Start Your Journey Today
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
                    >
                        Ready to Transform Your Career?
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4 }}
                        className="text-lg text-secondary-foreground/80 mb-8 max-w-2xl mx-auto"
                    >
                        Join over 50,000+ professionals who have already boosted their job search
                        with AI-powered resume analysis and smart job matching.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Button
                            size="lg"
                            asChild
                            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base px-8"
                        >
                            <Link to="/analyzer" className="flex items-center gap-2">
                                Analyze Resume Free
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            asChild
                            className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 text-base"
                        >
                            <Link to="/pricing">View Pricing Plans</Link>
                        </Button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6 }}
                        className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-secondary-foreground/10"
                    >
                        <div>
                            <p className="text-3xl md:text-4xl font-bold">50K+</p>
                            <p className="text-secondary-foreground/70 text-sm mt-1">Active Users</p>
                        </div>
                        <div>
                            <p className="text-3xl md:text-4xl font-bold">1M+</p>
                            <p className="text-secondary-foreground/70 text-sm mt-1">Resumes Analyzed</p>
                        </div>
                        <div>
                            <p className="text-3xl md:text-4xl font-bold">85%</p>
                            <p className="text-secondary-foreground/70 text-sm mt-1">Success Rate</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
