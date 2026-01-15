import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Brain, Briefcase, Rocket } from "lucide-react";

const HowItWorksSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const steps = [
        {
            icon: Upload,
            step: "01",
            title: "Upload Resume",
            description:
                "Simply upload your resume in PDF or DOCX format. Our system accepts all standard formats.",
        },
        {
            icon: Brain,
            step: "02",
            title: "AI Analysis",
            description:
                "Our AI analyzes your resume for keywords, formatting, skills, and ATS compatibility.",
        },
        {
            icon: Briefcase,
            step: "03",
            title: "Get Matched",
            description:
                "Receive personalized job recommendations based on your profile and preferences.",
        },
        {
            icon: Rocket,
            step: "04",
            title: "Apply & Succeed",
            description:
                "Apply to matched jobs with confidence and track your application progress.",
        },
    ];

    return (
        <section className="py-24 bg-background" ref={ref}>
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
          <span className="text-primary font-medium text-sm uppercase tracking-wider mb-4 block">
            How It Works
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Get Hired in 4 Simple Steps
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Our streamlined process makes it easy to optimize your resume and find the
                        perfect job match.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Connection Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent transform -translate-y-1/2" />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                className="relative text-center"
                            >
                                {/* Step Number */}
                                <div className="relative inline-block mb-6">
                                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto relative z-10">
                                        <step.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                                </div>

                                <h3 className="text-xl font-semibold text-foreground mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-muted-foreground">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
