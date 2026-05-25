import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { Link } from 'react-router-dom';
import portfolio from '../data/portfolio.config';

const Footer = () => {
    const navLinks = [
        { label: 'About', to: '/about' },
        { label: 'Skills', to: '/skills' },
        { label: 'Projects', to: '/projects' },
        { label: 'Experience', to: '/experience' },
        { label: 'Achievements', to: '/achievements' },
        { label: 'Certifications', to: '/certifications' },
        { label: 'Contact', to: '/contact' },
    ];

    return (
        <footer
            style={{
                background: '#0a1219',
                borderTop: '1px solid #1E3040',
                padding: '48px 0 24px',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                {/* Main row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
                    {/* Left — logo + bio */}
                    <div>
                        <div className="mb-3">
                            <span
                                className="font-sans font-black text-xl tracking-tight"
                                style={{
                                    background: 'linear-gradient(135deg, #00A8E1 0%, #00C2FF 40%, #7B61FF 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                HKT
                            </span>
                        </div>
                        <p className="font-sans text-xs leading-relaxed" style={{ color: '#8197A4', maxWidth: 220 }}>
                            {portfolio.bio.slice(0, 100)}...
                        </p>
                    </div>

                    {/* Center — nav + copyright */}
                    <div className="flex flex-col items-start md:items-center gap-4">
                        <div className="flex flex-wrap gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    className="font-sans text-xs transition-colors duration-200"
                                    style={{ color: '#8197A4', textDecoration: 'none' }}
                                    onMouseEnter={(e) => (e.target.style.color = '#ffffff')}
                                    onMouseLeave={(e) => (e.target.style.color = '#8197A4')}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                        <p className="font-sans text-xs" style={{ color: '#4a5568' }}>
                            © 2025 {portfolio.name}
                        </p>
                    </div>

                    {/* Right — icons + rating */}
                    <div className="flex flex-col items-start md:items-end gap-4">
                        <div className="flex items-center gap-4">
                            {[
                                { icon: <FaGithub size={18} />, href: portfolio.github, label: 'GitHub' },
                                { icon: <FaLinkedin size={18} />, href: portfolio.linkedin, label: 'LinkedIn' },
                                { icon: <MdEmail size={18} />, href: `mailto:${portfolio.email}`, label: 'Email' },
                            ].map(({ icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    style={{ color: '#8197A4', transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = '#00A8E1')}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = '#8197A4')}
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-sans font-black text-sm" style={{ color: '#00A8E1' }}>
                                {portfolio.cgpa}
                            </span>
                            <span className="font-sans font-bold text-sm" style={{ color: '#F5A623' }}>★</span>
                        </div>
                    </div>
                </div>

                {/* Bottom line */}
                <div
                    style={{
                        borderTop: '1px solid #1E3040',
                        paddingTop: 16,
                        textAlign: 'center',
                    }}
                >
                    <p className="font-sans" style={{ fontSize: 10, color: '#2d3748' }}>
                        Built with React + Framer Motion — Deployed on Vercel
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
