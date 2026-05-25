import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { HiExternalLink } from 'react-icons/hi';
import portfolio from '../data/portfolio.config';
import IconRenderer from '../utils/iconResolver';

const badgeStyles = {
    amber: { background: '#F5A623', color: '#0F171E' },
    green: { background: '#2ECC71', color: '#0F171E' },
};

const FeaturedProject = ({ project }) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
            background: 'linear-gradient(135deg, #1A242F 0%, #0F171E 100%)',
            border: '1px solid rgba(0,168,225,0.2)',
            borderRadius: 20,
            padding: '40px',
            marginBottom: 32,
            position: 'relative',
            overflow: 'hidden',
        }}
    >
        {/* Teal glow top-right */}
        <div
            style={{
                position: 'absolute',
                top: -60,
                right: -60,
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,168,225,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
            }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Left content */}
            <div className="lg:col-span-3">
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <span
                        className="font-sans font-black text-xs px-3 py-1 rounded-full"
                        style={badgeStyles[project.badgeColor]}
                    >
                        {project.status}
                    </span>
                    <span className="font-sans text-xs" style={{ color: '#8197A4' }}>
                        {project.year}
                    </span>
                </div>

                <div className="flex items-center gap-3 mb-2">
                    <div style={{
                        width: 52, height: 52, borderRadius: 12,
                        background: 'rgba(0,168,225,0.1)',
                        border: '1px solid rgba(0,168,225,0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <IconRenderer name={project.projectIcon} size={26} color="#00A8E1" />
                    </div>
                    <div>
                        <h3 className="font-sans font-black text-white" style={{ fontSize: 28 }}>
                            {project.title}
                        </h3>
                        <p className="font-sans font-semibold" style={{ color: '#00A8E1', fontSize: 14 }}>
                            {project.subtitle}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                    <span className="font-sans font-bold" style={{ color: '#F5A623' }}>
                        ★ {project.rating}
                    </span>
                </div>

                {/* Genre pills */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.genres.map((g) => (
                        <span
                            key={g}
                            className="font-sans text-xs"
                            style={{
                                border: '1px solid rgba(0,168,225,0.3)',
                                color: '#00A8E1',
                                borderRadius: 50,
                                padding: '3px 10px',
                                background: 'rgba(0,168,225,0.06)',
                            }}
                        >
                            {g}
                        </span>
                    ))}
                </div>

                <p className="font-sans leading-relaxed mb-6" style={{ fontSize: 14, color: '#8197A4', maxWidth: 480 }}>
                    {project.desc}
                </p>

                <div className="flex items-center gap-3 flex-wrap">
                    {project.liveDemo ? (
                        <motion.a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className="font-sans font-bold flex items-center gap-2"
                            style={{
                                background: '#00A8E1',
                                color: '#0F171E',
                                padding: '10px 22px',
                                borderRadius: 8,
                                textDecoration: 'none',
                                fontSize: 14,
                            }}
                        >
                            ▶ Live Demo
                        </motion.a>
                    ) : (
                        <span
                            className="font-sans font-bold flex items-center gap-2"
                            style={{
                                background: 'rgba(0,168,225,0.1)',
                                color: '#8197A4',
                                padding: '10px 22px',
                                borderRadius: 8,
                                fontSize: 14,
                                cursor: 'not-allowed',
                                border: '1px solid rgba(0,168,225,0.15)',
                            }}
                        >
                            ▶ Coming Soon
                        </span>
                    )}
                    <motion.a
                        href={project.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.06)' }}
                        whileTap={{ scale: 0.97 }}
                        className="font-sans font-bold flex items-center gap-2"
                        style={{
                            background: 'transparent',
                            color: '#ffffff',
                            padding: '10px 22px',
                            borderRadius: 8,
                            textDecoration: 'none',
                            fontSize: 14,
                            border: '1px solid rgba(255,255,255,0.2)',
                        }}
                    >
                        <FaGithub size={14} /> Source Code
                    </motion.a>
                </div>
            </div>

            {/* Right: tech stack */}
            <div className="lg:col-span-2">
                <p
                    className="font-sans font-bold uppercase tracking-widest mb-4"
                    style={{ fontSize: 10, color: '#8197A4', letterSpacing: '0.2em' }}
                >
                    Tech Stack
                </p>
                <div className="flex flex-col gap-3">
                    {project.tech.map((t) => (
                        <div key={t} className="flex items-center gap-3">
                            <span
                                style={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    background: '#00A8E1',
                                    display: 'block',
                                    flexShrink: 0,
                                }}
                            />
                            <span className="font-sans text-sm" style={{ color: '#ffffff' }}>
                                {t}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </motion.div>
);

const ProjectCard = ({ project }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <motion.div
            data-hide-cursor
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -6 }}
            style={{
                background: hovered
                    ? 'linear-gradient(145deg, #1d2d3a 0%, #152028 100%)'
                    : 'linear-gradient(145deg, #1A242F 0%, #0F171E 100%)',
                border: hovered
                    ? '1px solid rgba(0,168,225,0.5)'
                    : '1px solid #1E3040',
                borderRadius: 16,
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: hovered
                    ? '0 8px 30px rgba(0,168,225,0.2), 0 0 0 1px rgba(0,168,225,0.15)'
                    : '0 2px 8px rgba(0,0,0,0.2)',
                transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
            }}
        >
            {/* Card header */}
            <div
                style={{
                    background: 'linear-gradient(135deg, #1E3040 0%, #1A242F 100%)',
                    padding: '28px 24px 20px',
                    borderBottom: '1px solid #1E3040',
                }}
            >
                <div className="flex items-center justify-between mb-3">
                    <span
                        className="font-sans font-black text-xs px-3 py-1 rounded-full"
                        style={badgeStyles[project.badgeColor]}
                    >
                        {project.status}
                    </span>
                    <span className="font-sans text-xs" style={{ color: '#8197A4' }}>
                        {project.year}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <div style={{
                        width: 44, height: 44, borderRadius: 10,
                        background: 'rgba(0,168,225,0.1)',
                        border: '1px solid rgba(0,168,225,0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <IconRenderer name={project.projectIcon} size={22} color="#00A8E1" />
                    </div>
                    <div>
                        <h3 className="font-sans font-black text-white" style={{ fontSize: 18 }}>
                            {project.title}
                        </h3>
                        <p className="font-sans text-xs font-semibold" style={{ color: '#00A8E1' }}>
                            {project.subtitle}
                        </p>
                    </div>
                </div>
            </div>

            {/* Card body */}
            <div style={{ padding: '20px 24px 24px' }}>
                <div className="flex items-center gap-1 mb-3">
                    <span className="font-sans font-bold text-sm" style={{ color: '#F5A623' }}>
                        ★ {project.rating}
                    </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    {project.genres.map((g) => (
                        <span
                            key={g}
                            className="font-sans text-xs"
                            style={{
                                border: '1px solid rgba(0,168,225,0.3)',
                                color: '#00A8E1',
                                borderRadius: 50,
                                padding: '2px 8px',
                                background: 'rgba(0,168,225,0.06)',
                            }}
                        >
                            {g}
                        </span>
                    ))}
                </div>

                <p
                    className="font-sans leading-relaxed mb-5"
                    style={{ fontSize: 13, color: '#8197A4', lineHeight: 1.6 }}
                >
                    {project.desc}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                        <span
                            key={t}
                            className="font-sans text-xs"
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                color: '#8197A4',
                                borderRadius: 4,
                                padding: '3px 8px',
                                border: '1px solid #1E3040',
                            }}
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="flex gap-3">
                    {project.liveDemo ? (
                        <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-sans font-bold text-xs flex items-center gap-1"
                            style={{
                                background: '#00A8E1',
                                color: '#0F171E',
                                padding: '8px 14px',
                                borderRadius: 6,
                                textDecoration: 'none',
                            }}
                        >
                            ▶ Demo
                        </a>
                    ) : (
                        <span
                            className="font-sans font-bold text-xs"
                            style={{
                                background: 'rgba(0,168,225,0.08)',
                                color: '#8197A4',
                                padding: '8px 14px',
                                borderRadius: 6,
                                cursor: 'not-allowed',
                                border: '1px solid rgba(0,168,225,0.12)',
                            }}
                        >
                            Coming Soon
                        </span>
                    )}
                    <a
                        href={project.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans font-bold text-xs flex items-center gap-1"
                        style={{
                            background: 'rgba(255,255,255,0.06)',
                            color: '#ffffff',
                            padding: '8px 14px',
                            borderRadius: 6,
                            textDecoration: 'none',
                            border: '1px solid rgba(255,255,255,0.12)',
                        }}
                    >
                        <FaGithub size={12} /> Code
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const featured = portfolio.projects.find((p) => p.featured);
    const others = portfolio.projects.filter((p) => !p.featured);

    return (
        <section id="projects" style={{ background: '#0F171E', padding: '100px 0' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="mb-12"
                >
                    <p
                        className="font-sans font-bold tracking-widest uppercase mb-3"
                        style={{ fontSize: 11, color: '#00A8E1', letterSpacing: '0.2em' }}
                    >
                        Portfolio
                    </p>
                    <h2
                        className="font-sans font-black text-white"
                        style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
                    >
                        Featured Projects
                    </h2>
                </motion.div>

                {/* Featured */}
                {featured && <FeaturedProject project={featured} />}

                {/* Others grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {others.map((p) => (
                        <ProjectCard key={p.title} project={p} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
