import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Calendar, User, Clock } from "lucide-react";

const Blog = () => {
    const posts = [
        {
            id: 1,
            slug: "how-to-write-ats-friendly-resume",
            title: "How to Write an ATS-Friendly Resume in 2024",
            excerpt:
                "Learn the secrets to crafting a resume that passes Applicant Tracking Systems and lands on hiring managers' desks.",
            image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=500&fit=crop",
            author: "Sarah Johnson",
            date: "Jan 10, 2024",
            readTime: "5 min read",
            category: "Resume Tips",
        },
        {
            id: 2,
            slug: "top-skills-employers-look-for",
            title: "Top 10 Skills Employers Look for in 2024",
            excerpt:
                "Discover the most in-demand skills that can help you stand out in today's competitive job market.",
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
            author: "Michael Chen",
            date: "Jan 8, 2024",
            readTime: "7 min read",
            category: "Career Advice",
        },
        {
            id: 3,
            slug: "salary-negotiation-guide",
            title: "The Ultimate Guide to Salary Negotiation",
            excerpt:
                "Master the art of negotiating your salary with these proven strategies and techniques.",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop",
            author: "Emily Watson",
            date: "Jan 5, 2024",
            readTime: "8 min read",
            category: "Salary Tips",
        },
        {
            id: 4,
            slug: "remote-work-interview-tips",
            title: "Ace Your Remote Job Interview: 15 Pro Tips",
            excerpt:
                "Everything you need to know to excel in virtual interviews and land your dream remote position.",
            image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&h=500&fit=crop",
            author: "David Park",
            date: "Jan 3, 2024",
            readTime: "6 min read",
            category: "Interview Prep",
        },
        {
            id: 5,
            slug: "career-change-guide",
            title: "How to Successfully Change Careers in Your 30s",
            excerpt:
                "A complete roadmap for making a successful career transition at any age.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop",
            author: "Lisa Thompson",
            date: "Jan 1, 2024",
            readTime: "10 min read",
            category: "Career Change",
        },
        {
            id: 6,
            slug: "linkedin-profile-optimization",
            title: "Optimize Your LinkedIn Profile for Recruiters",
            excerpt:
                "Transform your LinkedIn profile into a powerful tool that attracts recruiters and opportunities.",
            image: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=800&h=500&fit=crop",
            author: "James Wilson",
            date: "Dec 28, 2023",
            readTime: "6 min read",
            category: "LinkedIn",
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
                Blog
              </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                                Career Tips & Insights
                            </h1>
                            <p className="text-lg text-muted-foreground">
                                Expert advice on resumes, job searching, interviews, and career growth
                                to help you succeed.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Featured Post */}
                <section className="py-12 bg-card">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Link
                                to={`/blog/${posts[0].slug}`}
                                className="block group"
                            >
                                <div className="grid md:grid-cols-2 gap-8 bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-colors">
                                    <div className="aspect-video md:aspect-auto overflow-hidden">
                                        <img
                                            src={posts[0].image}
                                            alt={posts[0].title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-8 flex flex-col justify-center">
                    <span className="text-primary text-sm font-medium mb-3">
                      {posts[0].category}
                    </span>
                                        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                                            {posts[0].title}
                                        </h2>
                                        <p className="text-muted-foreground mb-6">{posts[0].excerpt}</p>
                                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                          {posts[0].author}
                      </span>
                                            <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                                                {posts[0].date}
                      </span>
                                            <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                                                {posts[0].readTime}
                      </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* Blog Grid */}
                <section className="py-16 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.slice(1).map((post, index) => (
                                <motion.article
                                    key={post.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <Link
                                        to={`/blog/${post.slug}`}
                                        className="block group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-colors"
                                    >
                                        <div className="aspect-video overflow-hidden">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-6">
                      <span className="text-primary text-sm font-medium">
                        {post.category}
                      </span>
                                            <h3 className="text-xl font-semibold text-foreground mt-2 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                                {post.title}
                                            </h3>
                                            <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                                                {post.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                                <span>{post.date}</span>
                                                <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
                          Read more
                          <ArrowRight className="w-4 h-4" />
                        </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Blog;
