import { motion } from 'framer-motion';
import { useState } from 'react';
import portfolio from '../data/portfolio.config';
import IconRenderer from '../utils/iconResolver';

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.08 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

const SkillCard = ({ skill }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            data-hide-cursor
            variants={itemVariants}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            style={{
                minWidth: 115,
                height: 130,
                background: hovered
                    ? 'linear-gradient(145deg, #1d2d3a 0%, #263848 100%)'
                    : 'linear-gradient(145deg, #1A242F 0%, #232F3E 100%)',
                border: hovered
                    ? '1px solid rgba(0,168,225,0.5)'
                    : '1px solid #1E3040',
                borderRadius: 14,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                cursor: 'pointer',
                flexShrink: 0,
                position: 'relative',
                boxShadow: hovered
                    ? '0 6px 24px rgba(0,168,225,0.25), 0 0 0 1px rgba(0,168,225,0.15), inset 0 1px 0 rgba(0,168,225,0.1)'
                    : '0 2px 8px rgba(0,0,0,0.2)',
                transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
            }}
        >
            {/* Top edge glow line */}
            <div
                style={{
                    position: 'absolute',
                    top: -1,
                    left: '20%',
                    right: '20%',
                    height: 1,
                    background: hovered
                        ? 'linear-gradient(90deg, transparent, rgba(0,168,225,0.6), transparent)'
                        : 'transparent',
                    transition: 'background 0.35s ease',
                    borderRadius: 1,
                }}
            />

            {/* Internal soft glow */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 14,
                    background: hovered
                        ? 'radial-gradient(ellipse at 50% 20%, rgba(0,168,225,0.10) 0%, transparent 65%)'
                        : 'transparent',
                    transition: 'background 0.35s ease',
                    pointerEvents: 'none',
                }}
            />

            {/* Icon container */}
            <div
                style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: hovered
                        ? 'rgba(0,168,225,0.12)'
                        : 'rgba(0,168,225,0.06)',
                    border: hovered
                        ? '1px solid rgba(0,168,225,0.25)'
                        : '1px solid rgba(0,168,225,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 1,
                    transition: 'background 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
                    transform: hovered ? 'scale(1.08)' : 'scale(1)',
                }}
            >
                <IconRenderer
                    name={skill.icon}
                    size={24}
                    color={hovered ? '#22d3ee' : '#00A8E1'}
                    style={{ transition: 'color 0.3s ease' }}
                />
            </div>

            {/* Label */}
            <span
                className="font-sans font-semibold text-xs text-center px-2"
                style={{
                    color: hovered ? '#e2e8f0' : '#8a9fb0',
                    lineHeight: 1.3,
                    position: 'relative',
                    zIndex: 1,
                    transition: 'color 0.3s ease',
                }}
            >
                {skill.name}
            </span>
        </motion.div>
    );
};

const SkillRow = ({ title, skills, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mb-12"
    >
        {/* Row header */}
        <div className="flex items-center justify-between mb-5 px-1">
            <h3 className="font-sans font-bold text-white text-base">{title}</h3>
            <span
                className="font-sans text-xs font-semibold cursor-pointer"
                style={{ color: '#00A8E1' }}
            >
                see all →
            </span>
        </div>

        {/* Scrollable row — extra padding for glow to not clip */}
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex gap-4 pb-4"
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
            {skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
            ))}
        </motion.div>
    </motion.div>
);

const Skills = () => {
    return (
        <section id="skills" style={{ background: '#1A242F', padding: '100px 0' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="mb-14"
                >
                    <p
                        className="font-sans font-bold tracking-widest uppercase mb-3"
                        style={{ fontSize: 11, color: '#00A8E1', letterSpacing: '0.2em' }}
                    >
                        Technical Arsenal
                    </p>
                    <h2
                        className="font-sans font-black text-white"
                        style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
                    >
                        Skills & Technologies
                    </h2>
                </motion.div>

                <SkillRow title="Languages" skills={portfolio.skills.languages} delay={0} />
                <SkillRow title="Web Technologies" skills={portfolio.skills.webtech} delay={0.1} />
                <SkillRow title="Tools & Platforms" skills={portfolio.skills.tools} delay={0.2} />
            </div>
        </section>
    );
};

export default Skills;
