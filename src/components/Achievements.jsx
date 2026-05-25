import { motion } from 'framer-motion';
import { useState } from 'react';
import portfolio from '../data/portfolio.config';
import IconRenderer from '../utils/iconResolver';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const AchievementCard = ({ ach }) => {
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
                background: hovered
                    ? 'linear-gradient(145deg, #1f2d3a 0%, #162028 100%)'
                    : 'linear-gradient(145deg, #1A242F 0%, #0F171E 100%)',
                border: hovered
                    ? '1px solid rgba(245,166,35,0.4)'
                    : '1px solid #1E3040',
                borderRadius: 16,
                padding: '36px 28px',
                textAlign: 'center',
                cursor: 'default',
                position: 'relative',
                boxShadow: hovered
                    ? '0 8px 28px rgba(245,166,35,0.15), 0 0 0 1px rgba(245,166,35,0.12)'
                    : '0 2px 8px rgba(0,0,0,0.2)',
                transition: 'all 0.35s ease',
            }}
        >
            {/* Top glow line */}
            <div style={{
                position: 'absolute', top: -1, left: '20%', right: '20%', height: 1,
                background: hovered
                    ? 'linear-gradient(90deg, transparent, rgba(245,166,35,0.5), transparent)'
                    : 'transparent',
                transition: 'background 0.35s ease', borderRadius: 1,
            }} />

            {/* Icon */}
            <div style={{
                width: 60, height: 60, borderRadius: 14,
                background: hovered ? 'rgba(245,166,35,0.15)' : 'rgba(245,166,35,0.08)',
                border: hovered
                    ? '1px solid rgba(245,166,35,0.35)'
                    : '1px solid rgba(245,166,35,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px',
                transition: 'all 0.3s ease',
                transform: hovered ? 'scale(1.08)' : 'scale(1)',
            }}>
                <IconRenderer name={ach.icon} size={28} color={hovered ? '#FFD066' : '#F5A623'} />
            </div>

            <h3 className="font-sans font-black text-white text-base mb-2"
                style={{ color: hovered ? '#fff' : '#e2e8f0', transition: 'color 0.3s ease' }}
            >
                {ach.title}
            </h3>

            <p className="font-sans text-sm leading-relaxed mb-4"
                style={{ color: '#8197A4', lineHeight: 1.6 }}
            >
                {ach.desc}
            </p>

            <span className="font-mono font-bold text-xs"
                style={{ color: '#00A8E1', letterSpacing: '0.1em' }}
            >
                {ach.year}
            </span>
        </motion.div>
    );
};

const Achievements = () => {
    return (
        <section id="achievements" style={{ background: '#0F171E', padding: '100px 0' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="mb-12"
                >
                    <p className="font-sans font-bold tracking-widest uppercase mb-3"
                        style={{ fontSize: 11, color: '#F5A623', letterSpacing: '0.2em' }}
                    >
                        Recognition
                    </p>
                    <h2 className="font-sans font-black text-white mb-2"
                        style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
                    >
                        Achievements
                    </h2>
                    <div style={{
                        width: 48, height: 3,
                        background: 'linear-gradient(90deg, #F5A623, #FFD066)',
                        borderRadius: 2,
                    }} />
                </motion.div>

                {/* Cards grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    style={{ paddingTop: 8 }}
                >
                    {portfolio.achievements.map((ach) => (
                        <AchievementCard key={ach.title} ach={ach} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Achievements;
