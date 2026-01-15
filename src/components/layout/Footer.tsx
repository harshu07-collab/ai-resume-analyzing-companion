import { Link } from "react-router-dom";
import { FileText, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        product: [
            { name: "Features", path: "/#features" },
            { name: "Pricing", path: "/pricing" },
            { name: "Resume Analyzer", path: "/analyzer" },
            { name: "Job Matching", path: "/jobs" },
        ],
        company: [
            { name: "About Us", path: "/about" },
            { name: "Blog", path: "/blog" },
            { name: "Careers", path: "/careers" },
            { name: "Contact", path: "/contact" },
        ],
        legal: [
            { name: "Privacy Policy", path: "/privacy" },
            { name: "Terms of Service", path: "/terms" },
            { name: "Cookie Policy", path: "/cookies" },
        ],
    };

    return (
        <footer className="bg-secondary text-secondary-foreground">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                                <FileText className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <span className="font-bold text-xl">ResumeAI</span>
                        </Link>
                        <p className="text-secondary-foreground/70 mb-6 max-w-sm">
                            AI-powered resume analysis and job matching platform. Get hired faster with
                            personalized insights and relevant job recommendations.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-secondary-foreground/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-secondary-foreground/60 text-sm">
                            © {currentYear} ResumeAI. All rights reserved.
                        </p>
                        <p className="text-secondary-foreground/60 text-sm">
                            Made with ❤️ for job seekers worldwide
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
