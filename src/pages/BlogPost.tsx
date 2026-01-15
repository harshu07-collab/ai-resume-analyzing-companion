import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react";

const posts = [
    {
        id: 1,
        slug: "how-to-write-ats-friendly-resume",
        title: "How to Write an ATS-Friendly Resume in 2024",
        content: `
      <p>In today's competitive job market, your resume often has to pass through an Applicant Tracking System (ATS) before it ever reaches a human recruiter. Understanding how these systems work is crucial to getting your foot in the door.</p>
      
      <h3>What is an ATS?</h3>
      <p>An Applicant Tracking System is software used by employers to collect, sort, scan, and rank the job applications they receive. These systems search for specific keywords, skills, and experience relevant to the job description.</p>
      
      <h3>Key Strategies for ATS Optimization</h3>
      <ul>
        <li><strong>Use Standard Formatting:</strong> Avoid complex layouts, tables, or graphics that can confuse the ATS scanner.</li>
        <li><strong>Incorporate Relevant Keywords:</strong> Carefully read the job description and include the specific skills and terms mentioned.</li>
        <li><strong>Choose the Right File Format:</strong> Stick to PDF or DOCX unless specified otherwise.</li>
        <li><strong>Use Standard Section Headers:</strong> Use common terms like "Experience," "Education," and "Skills."</li>
      </ul>
      
      <h3>Conclusion</h3>
      <p>By following these simple steps, you can significantly increase the chances of your resume being seen by a real person. Remember, the goal is to be both human-friendly and machine-readable.</p>
    `,
        image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&h=600&fit=crop",
        author: "Sarah Johnson",
        date: "Jan 10, 2024",
        readTime: "5 min read",
        category: "Resume Tips",
    },
    {
        id: 2,
        slug: "top-skills-employers-look-for",
        title: "Top 10 Skills Employers Look for in 2024",
        content: `
      <p>The workplace is evolving rapidly, and the skills that were in demand a few years ago might not be the same as those needed today. Here are the top skills employers are searching for in 2024.</p>
      
      <h3>1. Artificial Intelligence Literacy</h3>
      <p>As AI becomes integrated into various business processes, understanding how to work alongside these tools is becoming a baseline requirement.</p>
      
      <h3>2. Emotional Intelligence</h3>
      <p>The ability to understand and manage your own emotions, and those of others, remains a uniquely human skill that AI cannot easily replicate.</p>
      
      <h3>3. Adaptability</h3>
      <p>Being able to pivot and learn new things quickly is essential in a fast-paced environment.</p>
      
      <h3>4. Data Analysis</h3>
      <p>The ability to interpret and make decisions based on data is highly valued across all industries.</p>
    `,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
        author: "Michael Chen",
        date: "Jan 8, 2024",
        readTime: "7 min read",
        category: "Career Advice",
    },
    // Add more posts if needed...
];

const BlogPost = () => {
    const { slug } = useParams();
    const post = posts.find((p) => p.slug === slug) || posts[0]; // Fallback to first post if not found

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-20 pb-16">
                {/* Hero Header */}
                <section className="relative h-[40vh] md:h-[50vh] min-h-[300px] w-full overflow-hidden">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="container mx-auto px-4 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full mb-4 inline-block">
                  {post.category}
                </span>
                                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight">
                                    {post.title}
                                </h1>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center justify-between py-8 border-b border-border gap-4">
                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                    {post.author}
                </span>
                                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                                    {post.date}
                </span>
                                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                                    {post.readTime}
                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" className="flex items-center gap-2">
                                    <Share2 className="w-4 h-4" />
                                    Share
                                </Button>
                            </div>
                        </div>

                        {/* Content */}
                        <motion.article
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="prose prose-lg dark:prose-invert max-w-none py-12"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Back to Blog */}
                        <div className="pt-8 border-t border-border mt-8">
                            <Button asChild variant="ghost" className="hover:gap-2 transition-all">
                                <Link to="/blog">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Blog
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default BlogPost;
