import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Mail,
    MessageSquare,
    MapPin,
    Phone,
    Send,
    Users,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        setTimeout(() => {
            toast({
                title: "Message sent!",
                description: "We'll get back to you within 24 hours.",
            });
            setIsLoading(false);
        }, 1500);
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            description: "support@resumeai.com",
            link: "mailto:support@resumeai.com",
        },
        {
            icon: Phone,
            title: "Call Us",
            description: "+91 9876 543 210",
            link: "tel:+919876543210",
        },
        {
            icon: MapPin,
            title: "Visit Us",
            description: "Bangalore, India",
            link: "#",
        },
    ];

    const team = [
        {
            name: "Coming Soon",
            role: "Founder & CEO",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
        },
        {
            name: "Coming Soon",
            role: "CTO",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
        },
        {
            name: "Coming Soon",
            role: "Head of Product",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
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
                Contact
              </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                                Get in Touch
                            </h1>
                            <p className="text-lg text-muted-foreground">
                                Have questions? We'd love to hear from you. Send us a message and
                                we'll respond as soon as possible.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Contact Form & Info */}
                <section className="py-12 bg-card">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                            {/* Contact Form */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                className="bg-background rounded-2xl border border-border p-8"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                        <MessageSquare className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-semibold text-foreground">
                                            Send us a message
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Fill out the form below
                                        </p>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First Name</Label>
                                            <Input id="firstName" placeholder="John" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last Name</Label>
                                            <Input id="lastName" placeholder="Doe" required />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="subject">Subject</Label>
                                        <Input id="subject" placeholder="How can we help?" required />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="message">Message</Label>
                                        <Textarea
                                            id="message"
                                            placeholder="Tell us more about your inquiry..."
                                            rows={5}
                                            required
                                        />
                                    </div>

                                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                                        {isLoading ? (
                                            "Sending..."
                                        ) : (
                                            <>
                                                Send Message
                                                <Send className="w-5 h-5 ml-2" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </motion.div>

                            {/* Contact Info */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="space-y-8"
                            >
                                {/* Contact Cards */}
                                <div className="space-y-4">
                                    {contactInfo.map((info, index) => (
                                        <a
                                            key={index}
                                            href={info.link}
                                            className="flex items-center gap-4 bg-background rounded-xl border border-border p-6 hover:border-primary/50 transition-colors"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                                <info.icon className="w-6 h-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-medium text-foreground">{info.title}</h3>
                                                <p className="text-muted-foreground">{info.description}</p>
                                            </div>
                                        </a>
                                    ))}
                                </div>

                                {/* Team Section */}
                                <div className="bg-background rounded-2xl border border-border p-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <Users className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-semibold text-foreground">Our Team</h2>
                                            <p className="text-sm text-muted-foreground">
                                                Meet the people behind ResumeAI
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        {team.map((member, index) => (
                                            <div key={index} className="text-center">
                                                <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-3 bg-muted">
                                                    <img
                                                        src={member.image}
                                                        alt={member.name}
                                                        className="w-full h-full object-cover opacity-50"
                                                    />
                                                </div>
                                                <h4 className="font-medium text-foreground text-sm">
                                                    {member.name}
                                                </h4>
                                                <p className="text-xs text-muted-foreground">{member.role}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Contact;
