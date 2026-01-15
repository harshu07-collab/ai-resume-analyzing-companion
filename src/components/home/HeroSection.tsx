import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Upload, Sparkles, CheckCircle } from "lucide-react";

const HeroSection = () => {
    const features = [
        "AI-Powered Analysis",
        "ATS Score Check",
        "Smart Job Matching",
    ];

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
                        >
                            <Sparkles className="w-4 h-4" />
                            AI-Powered Resume Intelligence
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
                        >
                            Land Your Dream Job with{" "}
                            <span className="text-primary">AI-Powered</span> Resume Analysis
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-lg text-muted-foreground mb-8 max-w-lg"
                        >
                            Upload your resume and get instant AI feedback, ATS compatibility score,
                            skill gap analysis, and personalized job recommendations.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-col sm:flex-row gap-4 mb-8"
                        >
                            <Button size="lg" asChild className="text-base px-8">
                                <Link to="/analyzer" className="flex items-center gap-2">
                                    <Upload className="w-5 h-5" />
                                    Analyze Resume Free
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild className="text-base">
                                <Link to="/pricing" className="flex items-center gap-2">
                                    View Pricing
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-4"
                        >
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 text-sm text-muted-foreground"
                                >
                                    <CheckCircle className="w-4 h-4 text-primary" />
                                    {feature}
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Content - Resume Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="relative">
                            {/* Main Card */}
                            <div className="bg-card rounded-2xl shadow-xl border border-border p-6 md:p-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Sparkles className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground">Resume Analysis</h3>
                                        <p className="text-sm text-muted-foreground">AI-powered insights</p>
                                    </div>
                                </div>

                                {/* Score Display */}
                                <div className="bg-background rounded-xl p-6 mb-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm font-medium text-muted-foreground">ATS Score</span>
                                        <span className="text-2xl font-bold text-primary">87%</span>
                                    </div>
                                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: "87%" }}
                                            transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-primary to-chart-1 rounded-full"
                                        />
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-medium text-muted-foreground">Detected Skills</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {["React", "TypeScript", "Node.js", "Python", "AWS"].map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                                            >
                        {skill}
                      </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Floating Card 1 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                                className="absolute -top-4 -right-4 bg-card rounded-xl shadow-lg border border-border p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-chart-1/20 flex items-center justify-center">
                                        <CheckCircle className="w-5 h-5 text-chart-1" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-foreground">15 Jobs Found</p>
                                        <p className="text-xs text-muted-foreground">Matching your profile</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Card 2 */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2 }}
                                className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-lg border border-border p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Sparkles className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-foreground">AI Suggestions</p>
                                        <p className="text-xs text-muted-foreground">3 improvements ready</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
