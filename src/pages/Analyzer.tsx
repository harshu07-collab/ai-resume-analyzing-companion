import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
    Upload,
    FileText,
    CheckCircle,
    AlertTriangle,
    Sparkles,
    Target,
    TrendingUp,
    Award,
    Briefcase,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Analyzer = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisComplete, setAnalysisComplete] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const { toast } = useToast();

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const handleFile = useCallback((uploadedFile: File) => {
        const validTypes = [
            "application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        if (!validTypes.includes(uploadedFile.type)) {
            toast({
                title: "Invalid file type",
                description: "Please upload a PDF or DOCX file.",
                variant: "destructive",
            });
            return;
        }
        setFile(uploadedFile);
    }, [toast]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, [handleFile]);

    const handleAnalyze = () => {
        if (!file) return;
        setIsAnalyzing(true);

        // Simulated analysis
        setTimeout(() => {
            setIsAnalyzing(false);
            setAnalysisComplete(true);
            toast({
                title: "Analysis complete!",
                description: "Your resume has been analyzed successfully.",
            });
        }, 3000);
    };

    const mockResults = {
        atsScore: 87,
        skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker"],
        strengths: [
            "Strong technical skills section",
            "Good use of action verbs",
            "Quantified achievements",
        ],
        improvements: [
            "Add more keywords for target roles",
            "Include a professional summary",
            "Optimize for ATS formatting",
        ],
        missingKeywords: ["Agile", "CI/CD", "Kubernetes", "GraphQL"],
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="pt-20">
                {/* Header */}
                <section className="py-16 bg-background">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center max-w-3xl mx-auto"
                        >
              <span className="text-primary font-medium text-sm uppercase tracking-wider mb-4 block">
                Resume Analyzer
              </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                                AI-Powered Resume Analysis
                            </h1>
                            <p className="text-lg text-muted-foreground">
                                Upload your resume and get instant feedback, ATS score, and personalized
                                improvement suggestions.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Upload Section */}
                <section className="py-12 bg-card">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            {!analysisComplete ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    {/* Upload Area */}
                                    <div
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                        className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                                            dragActive
                                                ? "border-primary bg-primary/5"
                                                : "border-border hover:border-primary/50"
                                        }`}
                                    >
                                        <input
                                            type="file"
                                            accept=".pdf,.docx"
                                            onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />

                                        {file ? (
                                            <div className="flex flex-col items-center">
                                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                                    <FileText className="w-8 h-8 text-primary" />
                                                </div>
                                                <p className="text-lg font-medium text-foreground mb-2">
                                                    {file.name}
                                                </p>
                                                <p className="text-sm text-muted-foreground mb-6">
                                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                                </p>
                                                <Button onClick={handleAnalyze} disabled={isAnalyzing} size="lg">
                                                    {isAnalyzing ? (
                                                        <>
                                                            <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                                                            Analyzing...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Sparkles className="w-5 h-5 mr-2" />
                                                            Analyze Resume
                                                        </>
                                                    )}
                                                </Button>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center">
                                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                                    <Upload className="w-8 h-8 text-primary" />
                                                </div>
                                                <p className="text-lg font-medium text-foreground mb-2">
                                                    Drop your resume here
                                                </p>
                                                <p className="text-muted-foreground mb-4">
                                                    or click to browse (PDF, DOCX)
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {isAnalyzing && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="mt-8"
                                        >
                                            <p className="text-center text-muted-foreground mb-4">
                                                Analyzing your resume with AI...
                                            </p>
                                            <Progress value={66} className="h-2" />
                                        </motion.div>
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="space-y-8"
                                >
                                    {/* ATS Score Card */}
                                    <div className="bg-background rounded-2xl border border-border p-8">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                                                <Target className="w-7 h-7 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-semibold text-foreground">ATS Score</h3>
                                                <p className="text-muted-foreground">How well your resume performs</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="relative w-32 h-32">
                                                <svg className="w-full h-full transform -rotate-90">
                                                    <circle
                                                        cx="64"
                                                        cy="64"
                                                        r="56"
                                                        fill="none"
                                                        stroke="hsl(var(--muted))"
                                                        strokeWidth="12"
                                                    />
                                                    <motion.circle
                                                        cx="64"
                                                        cy="64"
                                                        r="56"
                                                        fill="none"
                                                        stroke="hsl(var(--primary))"
                                                        strokeWidth="12"
                                                        strokeLinecap="round"
                                                        initial={{ strokeDasharray: "0 352" }}
                                                        animate={{
                                                            strokeDasharray: `${(mockResults.atsScore / 100) * 352} 352`,
                                                        }}
                                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                                    />
                                                </svg>
                                                <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-3xl font-bold text-foreground">
                            {mockResults.atsScore}%
                          </span>
                                                </div>
                                            </div>
                                            <div className="flex-1">
                                                <Progress value={mockResults.atsScore} className="h-4 mb-4" />
                                                <p className="text-muted-foreground">
                                                    Your resume scores above average! A few tweaks can get you to 95%+.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Skills & Keywords */}
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="bg-background rounded-2xl border border-border p-8">
                                            <div className="flex items-center gap-3 mb-6">
                                                <Award className="w-6 h-6 text-primary" />
                                                <h3 className="text-lg font-semibold text-foreground">
                                                    Detected Skills
                                                </h3>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {mockResults.skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                                                    >
                            {skill}
                          </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="bg-background rounded-2xl border border-border p-8">
                                            <div className="flex items-center gap-3 mb-6">
                                                <AlertTriangle className="w-6 h-6 text-destructive" />
                                                <h3 className="text-lg font-semibold text-foreground">
                                                    Missing Keywords
                                                </h3>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {mockResults.missingKeywords.map((keyword) => (
                                                    <span
                                                        key={keyword}
                                                        className="px-3 py-1 bg-destructive/10 text-destructive text-sm rounded-full"
                                                    >
                            {keyword}
                          </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Strengths & Improvements */}
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="bg-background rounded-2xl border border-border p-8">
                                            <div className="flex items-center gap-3 mb-6">
                                                <CheckCircle className="w-6 h-6 text-chart-1" />
                                                <h3 className="text-lg font-semibold text-foreground">Strengths</h3>
                                            </div>
                                            <ul className="space-y-3">
                                                {mockResults.strengths.map((strength, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <CheckCircle className="w-5 h-5 text-chart-1 flex-shrink-0 mt-0.5" />
                                                        <span className="text-foreground">{strength}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="bg-background rounded-2xl border border-border p-8">
                                            <div className="flex items-center gap-3 mb-6">
                                                <TrendingUp className="w-6 h-6 text-primary" />
                                                <h3 className="text-lg font-semibold text-foreground">
                                                    Suggested Improvements
                                                </h3>
                                            </div>
                                            <ul className="space-y-3">
                                                {mockResults.improvements.map((improvement, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                                        <span className="text-foreground">{improvement}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <Button size="lg" className="flex items-center gap-2">
                                            <Briefcase className="w-5 h-5" />
                                            Find Matching Jobs
                                        </Button>
                                        <Button
                                            size="lg"
                                            variant="outline"
                                            onClick={() => {
                                                setFile(null);
                                                setAnalysisComplete(false);
                                            }}
                                        >
                                            Analyze Another Resume
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Analyzer;
