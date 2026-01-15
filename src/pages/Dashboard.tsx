import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
    FileText,
    Briefcase,
    TrendingUp,
    Target,
    Clock,
    ArrowRight,
    Plus,
    Eye,
    Sparkles,
} from "lucide-react";

const Dashboard = () => {
    const stats = [
        { label: "Resumes Analyzed", value: "3", icon: FileText, trend: "+1 this week" },
        { label: "Jobs Matched", value: "24", icon: Briefcase, trend: "+8 new" },
        { label: "Average ATS Score", value: "85%", icon: Target, trend: "+5% improved" },
        { label: "Applications", value: "7", icon: TrendingUp, trend: "2 pending" },
    ];

    const recentResumes = [
        { name: "Software_Engineer_Resume.pdf", date: "Jan 12, 2024", score: 87 },
        { name: "Product_Manager_CV.docx", date: "Jan 8, 2024", score: 72 },
        { name: "Frontend_Developer.pdf", date: "Jan 5, 2024", score: 91 },
    ];

    const recentJobs = [
        { title: "Senior React Developer", company: "Google", match: 92 },
        { title: "Full Stack Engineer", company: "Microsoft", match: 88 },
        { title: "Frontend Lead", company: "Amazon", match: 85 },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="pt-20 pb-12">
                {/* Header */}
                <section className="py-8 bg-background">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                            <div>
                                <h1 className="text-3xl font-bold text-foreground mb-2">
                                    Welcome back, John! 👋
                                </h1>
                                <p className="text-muted-foreground">
                                    Here's an overview of your job search progress.
                                </p>
                            </div>
                            <Button asChild size="lg">
                                <Link to="/analyzer" className="flex items-center gap-2">
                                    <Plus className="w-5 h-5" />
                                    Analyze New Resume
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                </section>

                {/* Stats Grid */}
                <section className="py-6 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="bg-card rounded-2xl border border-border p-6"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <stat.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {stat.trend}
                    </span>
                                    </div>
                                    <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-6 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Recent Resumes */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="bg-card rounded-2xl border border-border p-6"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-foreground">Recent Resumes</h2>
                                    <Link
                                        to="/analyzer"
                                        className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                                    >
                                        View All
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>

                                <div className="space-y-4">
                                    {recentResumes.map((resume, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-4 p-4 bg-background rounded-xl border border-border"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-primary" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-foreground truncate">{resume.name}</p>
                                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {resume.date}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-primary">{resume.score}%</p>
                                                <p className="text-xs text-muted-foreground">ATS Score</p>
                                            </div>
                                            <Button variant="ghost" size="sm">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Recent Job Matches */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="bg-card rounded-2xl border border-border p-6"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-foreground">Top Job Matches</h2>
                                    <Link
                                        to="/jobs"
                                        className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                                    >
                                        View All
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>

                                <div className="space-y-4">
                                    {recentJobs.map((job, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-4 p-4 bg-background rounded-xl border border-border"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-chart-1/10 flex items-center justify-center">
                                                <Briefcase className="w-5 h-5 text-chart-1" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-foreground truncate">{job.title}</p>
                                                <p className="text-sm text-muted-foreground">{job.company}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-primary">{job.match}%</p>
                                                <p className="text-xs text-muted-foreground">Match</p>
                                            </div>
                                            <Button size="sm">Apply</Button>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Upgrade Banner */}
                <section className="py-6 bg-background">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="bg-secondary text-secondary-foreground rounded-2xl p-8 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                                        <Sparkles className="w-7 h-7 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">Upgrade to Silver</h3>
                                        <p className="text-secondary-foreground/70">
                                            Unlock unlimited job searches and AI resume rewriting
                                        </p>
                                    </div>
                                </div>
                                <Button
                                    asChild
                                    size="lg"
                                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                                >
                                    <Link to="/pricing">Upgrade Now</Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Dashboard;
