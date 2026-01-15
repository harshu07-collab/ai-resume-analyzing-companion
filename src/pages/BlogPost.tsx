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
    {
        id: 3,
        slug: "salary-negotiation-guide",
        title: "The Ultimate Guide to Salary Negotiation",
        content: `
      <p>Negotiating your salary is one of the most important conversations you'll have in your career. Many people leave money on the table simply because they're afraid to ask.</p>
      
      <h3>Preparation is Key</h3>
      <p>Before you enter the negotiation, research the market rate for your role, location, and experience level. Use tools like Glassdoor, Payscale, and LinkedIn Salary.</p>
      
      <h3>Know Your Value</h3>
      <p>Be ready to articulate the value you bring to the company. Highlight your achievements, unique skills, and the positive impact you've had in previous roles.</p>
      
      <h3>The Art of the Ask</h3>
      <p>When you receive an offer, express your enthusiasm for the role first. Then, calmly present your counter-offer based on your research and value proposition.</p>
    `,
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=600&fit=crop",
        author: "Emily Watson",
        date: "Jan 5, 2024",
        readTime: "8 min read",
        category: "Salary Tips",
    },
    {
        id: 4,
        slug: "remote-work-interview-tips",
        title: "Ace Your Remote Job Interview: 15 Pro Tips",
        content: `
      <p>Remote interviews have become the norm, but they require a different set of skills than in-person meetings. Here's how to ensure you're ready for your virtual close-up.</p>
      
      <h3>Test Your Tech</h3>
      <p>Ensure your internet connection, camera, and microphone are working perfectly well before the interview starts.</p>
      
      <h3>Optimize Your Environment</h3>
      <p>Find a quiet, well-lit space with a professional background. Lighting should be in front of you, not behind.</p>
      
      <h3>Engage Through the Screen</h3>
      <p>Look directly at the camera to maintain "eye contact" and use slightly more animated gestures to convey energy and interest.</p>
    `,
        image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=1200&h=600&fit=crop",
        author: "David Park",
        date: "Jan 3, 2024",
        readTime: "6 min read",
        category: "Interview Prep",
    },
    {
        id: 5,
        slug: "career-change-guide",
        title: "How to Successfully Change Careers in Your 30s",
        content: `
      <p>Changing careers in your 30s can feel daunting, but it's actually an excellent time to make a move. You have a solid foundation of transferable skills and a better understanding of what you truly want.</p>
      
      <h3>Identify Transferable Skills</h3>
      <p>Focus on skills that are valuable across industries, such as project management, leadership, communication, and problem-solving.</p>
      
      <h3>Fill the Gaps</h3>
      <p>Identify the specific skills or certifications needed for your new field and create a plan to acquire them through courses or side projects.</p>
      
      <h3>Network Strategically</h3>
      <p>Connect with people in your target industry to learn about the reality of the work and discover unadvertised opportunities.</p>
    `,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop",
        author: "Lisa Thompson",
        date: "Jan 1, 2024",
        readTime: "10 min read",
        category: "Career Change",
    },
    {
        id: 6,
        slug: "linkedin-profile-optimization",
        title: "Optimize Your LinkedIn Profile for Recruiters",
        content: `
      <p>Your LinkedIn profile is often the first place a recruiter looks. Making a strong first impression is critical to your job search success.</p>
      
      <h3>Write a Compelling Headline</h3>
      <p>Go beyond just your current job title. Include keywords related to your expertise and the value you provide.</p>
      
      <h3>Use a Professional Photo</h3>
      <p>A high-quality, professional-looking headshot can significantly increase your profile views and connection requests.</p>
      
      <h3>Craft an Engaging Summary</h3>
      <p>Tell your professional story, highlight your biggest achievements, and mention what you're looking for next.</p>
    `,
        image: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=1200&h=600&fit=crop",
        author: "James Wilson",
        date: "Dec 28, 2023",
        readTime: "6 min read",
        category: "LinkedIn",
    },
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
