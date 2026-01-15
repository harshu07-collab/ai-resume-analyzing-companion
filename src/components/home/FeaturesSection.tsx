import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
    FileSearch,
    Target,
    Briefcase,
    TrendingUp,
    Shield,
    Zap,
} from "lucide-react";

const FeaturesSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const features = [
        {
            icon: FileSearch,
            title: "AI Resume Analysis",
            description:
                "Our AI scans your resume for keywords, formatting issues, and content quality to give you actionable feedback.",
        },
        {
            icon: Target,
            title: "ATS Score Check",
            description:
                "See how well your resume performs against Applicant Tracking Systems used by top companies.",
        },
        {
            icon: Briefcase,
            title: "Smart Job Matching",
            description:
                "Get personalized job recommendations based on your skills, experience, and career goals.",
        },
        {
            icon: TrendingUp,
            title: "Skill Gap Analysis",
            description:
                "Identify missing skills and get recommendations to boost your profile for target roles.",
        },
        {
            icon: Shield,
            title: "Privacy First",
            description:
                "Your resume data is encrypted and never shared. We respect your privacy and security.",
        },
        {
            icon: Zap,
            title: "Instant Results",
            description:
                "Get comprehensive analysis in seconds, not hours. Fast, accurate, and always available.",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section id="features" className="py-24 bg-card" ref={ref}>
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
          <span className="text-primary font-medium text-sm uppercase tracking-wider mb-4 block">
            Features
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Everything You Need to Land Your Dream Job
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Powerful AI tools designed to help you stand out from the crowd and get
                        noticed by top employers.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="group bg-background rounded-2xl p-8 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                                <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturesSection;
