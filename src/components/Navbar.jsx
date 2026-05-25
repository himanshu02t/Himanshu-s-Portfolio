import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Skills', to: '/skills' },
    { label: 'Projects', to: '/projects' },
    { label: 'Experience', to: '/experience' },
    { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (to) => location.pathname === to;

    return (
        <nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                background: 'rgba(15,23,30,0.97)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderBottom: scrolled ? '1px solid rgba(0,168,225,0.15)' : '1px solid transparent',
                boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
                transition: 'all 0.3s ease',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo → Home */}
                    <Link to="/" style={{ textDecoration: 'none' }}>
                        <span
                            className="font-sans font-black text-2xl tracking-tight"
                            style={{
                                background: 'linear-gradient(135deg, #00A8E1 0%, #00C2FF 40%, #7B61FF 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            HKT
                        </span>
                    </Link>

                    {/* Desktop links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                to={link.to}
                                onClick={() => setMenuOpen(false)}
                                className="font-sans text-sm font-semibold transition-colors duration-200"
                                style={{
                                    textDecoration: 'none',
                                    color: isActive(link.to) ? '#00A8E1' : '#8197A4',
                                    borderBottom: isActive(link.to) ? '2px solid #00A8E1' : '2px solid transparent',
                                    paddingBottom: '2px',
                                    transition: 'color 0.2s, border-color 0.2s',
                                }}
                                onMouseEnter={(e) => { if (!isActive(link.to)) e.currentTarget.style.color = '#ffffff'; }}
                                onMouseLeave={(e) => { if (!isActive(link.to)) e.currentTarget.style.color = '#8197A4'; }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Available badge */}
                    <div className="hidden md:flex items-center gap-2">
                        <span
                            className="block rounded-full animate-pulse"
                            style={{ width: 8, height: 8, background: '#2ECC71', boxShadow: '0 0 8px #2ECC71' }}
                        />
                        <span className="font-sans text-xs font-semibold" style={{ color: '#8197A4' }}>
                            Available for Internships
                        </span>
                    </div>

                    {/* Hamburger */}
                    <button
                        className="md:hidden flex flex-col gap-1.5 p-2"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span style={{ display: 'block', width: 22, height: 2, background: '#00A8E1', transition: 'all 0.3s', transformOrigin: 'center', transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : 'none' }} />
                        <span style={{ display: 'block', width: 22, height: 2, background: '#00A8E1', transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
                        <span style={{ display: 'block', width: 22, height: 2, background: '#00A8E1', transition: 'all 0.3s', transformOrigin: 'center', transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : 'none' }} />
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ background: 'rgba(15,23,30,0.98)', overflow: 'hidden' }}
                    >
                        <div className="px-4 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    onClick={() => setMenuOpen(false)}
                                    className="font-sans text-sm font-semibold"
                                    style={{
                                        textDecoration: 'none',
                                        color: isActive(link.to) ? '#00A8E1' : '#8197A4',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="flex items-center gap-2 pt-2" style={{ borderTop: '1px solid rgba(0,168,225,0.15)' }}>
                                <span className="block rounded-full animate-pulse" style={{ width: 8, height: 8, background: '#2ECC71', boxShadow: '0 0 8px #2ECC71' }} />
                                <span className="font-sans text-xs" style={{ color: '#8197A4' }}>Available for Internships</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
