import { motion } from 'framer-motion';
import { useState } from 'react';
import portfolio from '../data/portfolio.config';
import IconRenderer from '../utils/iconResolver';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const CertCard = ({ cert }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <motion.div
            data-hide-cursor
            variants={itemVariants}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            style={{
                minWidth: 230,
                height: 125,
                background: hovered
                    ? 'linear-gradient(145deg, #263848 0%, #1d2d3a 100%)'
                    : 'linear-gradient(145deg, #232F3E 0%, #1A242F 100%)',
                border: hovered
                    ? '1px solid rgba(0,168,225,0.45)'
                    : '1px solid #1E3040',
                borderRadius: 12,
                padding: '20px 20px',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 16,
                cursor: 'pointer',
                flexShrink: 0,
                position: 'relative',
                boxShadow: hovered
                    ? '0 6px 24px rgba(0,168,225,0.2), 0 0 0 1px rgba(0,168,225,0.12)'
                    : '0 2px 8px rgba(0,0,0,0.15)',
                transition: 'all 0.35s ease',
            }}
        >
            {/* Top glow line */}
            <div style={{
                position: 'absolute', top: -1, left: '20%', right: '20%', height: 1,
                background: hovered
                    ? 'linear-gradient(90deg, transparent, rgba(0,168,225,0.5), transparent)'
                    : 'transparent',
                transition: 'background 0.35s ease', borderRadius: 1,
            }} />

            {/* Icon */}
            <div style={{
                width: 48, height: 48, borderRadius: 10,
                background: hovered ? 'rgba(0,168,225,0.14)' : 'rgba(0,168,225,0.07)',
                border: hovered
                    ? '1px solid rgba(0,168,225,0.3)'
                    : '1px solid rgba(0,168,225,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.3s ease',
                transform: hovered ? 'scale(1.08)' : 'scale(1)',
            }}>
                <IconRenderer name={cert.icon} size={22} color={hovered ? '#22d3ee' : '#00A8E1'} />
            </div>

            {/* Info */}
            <div>
                <p className="font-sans font-bold"
                    style={{
                        fontSize: 14,
                        color: hovered ? '#fff' : '#e2e8f0',
                        lineHeight: 1.3, marginBottom: 3,
                        transition: 'color 0.3s ease',
                    }}
                >
                    {cert.name}
                </p>
                <p className="font-sans text-xs"
                    style={{ color: '#8197A4', marginBottom: 4, lineHeight: 1.3 }}
                >
                    {cert.issuer}
                </p>
                <p className="font-mono font-bold"
                    style={{ fontSize: 11, color: '#00A8E1', marginBottom: 4 }}
                >
                    {cert.year}
                </p>
                {cert.link ? (
                    <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-xs"
                        style={{ color: '#2ECC71', textDecoration: 'none' }}
                        onMouseEnter={(e) => (e.target.style.textDecoration = 'underline')}
                        onMouseLeave={(e) => (e.target.style.textDecoration = 'none')}
                    >
                        Verified ✓
                    </a>
                ) : (
                    <p className="font-sans text-xs" style={{ color: '#2ECC71' }}>
                        Verified ✓
                    </p>
                )}
            </div>
        </motion.div>
    );
};

const Certifications = () => {
    return (
        <section id="certifications" style={{ background: '#1A242F', padding: '100px 0' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="mb-10"
                >
                    <p className="font-sans font-bold tracking-widest uppercase mb-3"
                        style={{ fontSize: 11, color: '#00A8E1', letterSpacing: '0.2em' }}
                    >
                        Learning
                    </p>
                    <h2 className="font-sans font-black text-white"
                        style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
                    >
                        Certifications
                    </h2>
                </motion.div>

                {/* Horizontal scroll row — extra padding for glow */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="flex gap-5 pb-4"
                    style={{
                        overflowX: 'auto',
                        overflowY: 'visible',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        paddingTop: 12,
                        paddingBottom: 16,
                        marginTop: -8,
                    }}
                >
                    {portfolio.certifications.map((cert) => (
                        <CertCard key={cert.name} cert={cert} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
