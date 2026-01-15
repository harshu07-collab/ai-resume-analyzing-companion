import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Search,
    MapPin,
    Building2,
    Clock,
    ExternalLink,
    Briefcase,
    Filter,
} from "lucide-react";

const Jobs = () => {
    const [searchQuery, setSearchQuery] = useState("");

    const mockJobs = [
        {
            id: 1,
            title: "Senior Frontend Developer",
            company: "Google",
            location: "Bangalore, India",
            type: "Full-time",
            salary: "₹25-40 LPA",
            skills: ["React", "TypeScript", "Node.js"],
            matchScore: 92,
            postedAgo: "2 days ago",
            logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&h=100&fit=crop",
        },
        {
            id: 2,
            title: "Full Stack Engineer",
            company: "Microsoft",
            location: "Hyderabad, India",
            type: "Full-time",
            salary: "₹20-35 LPA",
            skills: ["React", "Python", "AWS"],
            matchScore: 88,
            postedAgo: "5 days ago",
            logo: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop",
        },
        {
            id: 3,
            title: "Software Development Engineer",
            company: "Amazon",
            location: "Remote",
            type: "Full-time",
            salary: "₹22-38 LPA",
            skills: ["Java", "AWS", "Docker"],
            matchScore: 85,
            postedAgo: "1 week ago",
            logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100&h=100&fit=crop",
        },
        {
            id: 4,
            title: "React Developer",
            company: "Flipkart",
            location: "Bangalore, India",
            type: "Full-time",
            salary: "₹15-25 LPA",
            skills: ["React", "JavaScript", "CSS"],
            matchScore: 82,
            postedAgo: "3 days ago",
            logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop",
        },
        {
            id: 5,
            title: "Backend Developer",
            company: "Swiggy",
            location: "Bangalore, India",
            type: "Full-time",
            salary: "₹18-30 LPA",
            skills: ["Node.js", "MongoDB", "Kubernetes"],
            matchScore: 78,
            postedAgo: "4 days ago",
            logo: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=100&h=100&fit=crop",
        },
    ];

    const filteredJobs = mockJobs.filter(
        (job) =>
            job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.skills.some((skill) =>
                skill.toLowerCase().includes(searchQuery.toLowerCase())
            )
    );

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
                            className="text-center max-w-3xl mx-auto mb-12"
                        >
              <span className="text-primary font-medium text-sm uppercase tracking-wider mb-4 block">
                Job Matches
              </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                                Jobs Matched to Your Skills
                            </h1>
                            <p className="text-lg text-muted-foreground">
                                Based on your resume analysis, we've found these opportunities that match
                                your profile.
                            </p>
                        </motion.div>

                        {/* Search Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="max-w-2xl mx-auto"
                        >
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <Input
                                    type="text"
                                    placeholder="Search by title, company, or skills..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-12 pr-4 py-6 text-lg"
                                />
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Jobs List */}
                <section className="py-12 bg-card">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between mb-8">
                            <p className="text-muted-foreground">
                                Showing <span className="font-medium text-foreground">{filteredJobs.length}</span> jobs
                            </p>
                            <Button variant="outline" size="sm" className="flex items-center gap-2">
                                <Filter className="w-4 h-4" />
                                Filters
                            </Button>
                        </div>

                        <div className="space-y-6">
                            {filteredJobs.map((job, index) => (
                                <motion.div
                                    key={job.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="bg-background rounded-2xl border border-border p-6 hover:border-primary/50 hover:shadow-lg transition-all"
                                >
                                    <div className="flex flex-col md:flex-row gap-6">
                                        {/* Company Logo */}
                                        <div className="flex-shrink-0">
                                            <div className="w-16 h-16 rounded-xl bg-muted overflow-hidden">
                                                <img
                                                    src={job.logo}
                                                    alt={job.company}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        </div>

                                        {/* Job Details */}
                                        <div className="flex-1">
                                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                                                <div>
                                                    <h3 className="text-xl font-semibold text-foreground mb-1">
                                                        {job.title}
                                                    </h3>
                                                    <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
                            <span className="flex items-center gap-1">
                              <Building2 className="w-4 h-4" />
                                {job.company}
                            </span>
                                                        <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                                                            {job.location}
                            </span>
                                                        <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                                                            {job.postedAgo}
                            </span>
                                                    </div>
                                                </div>

                                                {/* Match Score */}
                                                <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                                                    <Briefcase className="w-4 h-4 text-primary" />
                                                    <span className="font-semibold text-primary">
                            {job.matchScore}% Match
                          </span>
                                                </div>
                                            </div>

                                            {/* Skills */}
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {job.skills.map((skill) => (
                                                    <Badge key={skill} variant="secondary">
                                                        {skill}
                                                    </Badge>
                                                ))}
                                            </div>

                                            {/* Footer */}
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                <div className="flex items-center gap-4">
                                                    <Badge variant="outline">{job.type}</Badge>
                                                    <span className="font-medium text-foreground">{job.salary}</span>
                                                </div>
                                                <Button className="flex items-center gap-2">
                                                    Apply Now
                                                    <ExternalLink className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {filteredJobs.length === 0 && (
                            <div className="text-center py-16">
                                <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-foreground mb-2">No jobs found</h3>
                                <p className="text-muted-foreground">
                                    Try adjusting your search or filters.
                                </p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Jobs;
