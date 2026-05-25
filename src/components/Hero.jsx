import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { BsTelephoneFill } from 'react-icons/bs';
import { useTyping } from '../hooks/useTyping';
import portfolio from '../data/portfolio.config';

const techStack = ['React', 'JavaScript', 'HTML/CSS', 'Python', 'C/C++', 'Git', 'MySQL', 'API Integration'];

const Hero = () => {
    const typedText = useTyping(portfolio.typingPhrases);
    const navigate = useNavigate();

    return (
        <section
            id="hero"
            className="relative w-full flex items-end"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(180deg, #0F171E 0%, #0F171E 100%)',
                paddingTop: '64px',
            }}
        >
            {/* Background grid */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                        'linear-gradient(rgba(0,168,225,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,168,225,0.03) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                    zIndex: 1,
                    pointerEvents: 'none',
                }}
            />

            {/* Bottom gradient fade */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '120px',
                    background: 'linear-gradient(transparent, #0F171E)',
                    zIndex: 2,
                    pointerEvents: 'none',
                }}
            />

            <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-20 pt-12" style={{ zIndex: 3 }}>
                <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
                    {/* Left content */}
                    <div className="flex-1 max-w-2xl">
                        {/* Featured tag */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-2 mb-4"
                        >
                            <span
                                className="font-sans font-bold tracking-widest uppercase"
                                style={{ fontSize: 11, color: '#00A8E1', letterSpacing: '0.2em' }}
                            >
                                ★ Featured Developer
                            </span>
                        </motion.div>

                        {/* Metadata row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="flex items-center gap-3 mb-5 flex-wrap"
                        >
                            <span className="font-sans font-bold text-sm" style={{ color: '#F5A623' }}>
                                ★ {portfolio.cgpa}
                            </span>
                            <span style={{ color: '#1E3040' }}>•</span>
                            <span className="font-sans text-sm" style={{ color: '#8197A4' }}>
                                {portfolio.degree}
                            </span>
                            <span style={{ color: '#1E3040' }}>•</span>
                            <span className="font-sans text-sm" style={{ color: '#8197A4' }}>
                                {portfolio.degreeYears}
                            </span>
                        </motion.div>

                        {/* Name */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                        >
                            <h1
                                className="font-sans leading-none font-black tracking-tight mb-1"
                                style={{ fontSize: 'clamp(52px, 8vw, 110px)', color: '#ffffff' }}
                            >
                                HIMANSHU KUMAR
                            </h1>
                            <h1
                                className="font-sans leading-none font-black tracking-tight mb-6"
                                style={{ fontSize: 'clamp(52px, 8vw, 110px)', color: '#00A8E1' }}
                            >
                                TIWARI.
                            </h1>
                        </motion.div>

                        {/* Typing animation */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex items-center gap-2 mb-4"
                            style={{ minHeight: 32 }}
                        >
                            <span
                                className="font-sans font-bold"
                                style={{ fontSize: 20, color: '#00A8E1' }}
                            >
                                {typedText}
                            </span>
                            <span
                                style={{
                                    display: 'inline-block',
                                    width: 2,
                                    height: 22,
                                    background: '#00A8E1',
                                    animation: 'blink 1s step-end infinite',
                                }}
                            />
                        </motion.div>

                        {/* Bio */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.5 }}
                            className="font-sans max-w-lg leading-relaxed mb-8"
                            style={{ fontSize: 15, color: '#8197A4' }}
                        >
                            {portfolio.bio}
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.6 }}
                            className="flex flex-wrap items-center gap-4 mb-8"
                        >
                            <motion.button
                                onClick={() => navigate('/projects')}
                                whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(0,168,225,0.4)' }}
                                whileTap={{ scale: 0.97 }}
                                className="font-sans font-bold flex items-center gap-2"
                                style={{
                                    background: '#00A8E1',
                                    color: '#0F171E',
                                    padding: '12px 28px',
                                    borderRadius: 50,
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: 15,
                                }}
                            >
                                ▶ View Projects
                            </motion.button>
                            <motion.a
                                href={portfolio.resumeLink || portfolio.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.08)' }}
                                whileTap={{ scale: 0.97 }}
                                className="font-sans font-bold flex items-center gap-2"
                                style={{
                                    background: 'transparent',
                                    color: '#ffffff',
                                    padding: '12px 28px',
                                    borderRadius: 50,
                                    border: '1.5px solid rgba(255,255,255,0.4)',
                                    cursor: 'pointer',
                                    fontSize: 15,
                                    textDecoration: 'none',
                                }}
                            >
                                + Download CV
                            </motion.a>
                        </motion.div>

                        {/* Social icons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.7 }}
                            className="flex items-center gap-5"
                        >
                            {[
                                { icon: <FaGithub size={20} />, href: portfolio.github, label: 'GitHub' },
                                { icon: <FaLinkedin size={20} />, href: portfolio.linkedin, label: 'LinkedIn' },
                                { icon: <MdEmail size={20} />, href: `mailto:${portfolio.email}`, label: 'Email' },
                                { icon: <BsTelephoneFill size={18} />, href: `tel:${portfolio.phone}`, label: 'Phone' },
                            ].map(({ icon, href, label }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.2, color: '#00A8E1' }}
                                    aria-label={label}
                                    style={{ color: '#8197A4', transition: 'color 0.2s' }}
                                >
                                    {icon}
                                </motion.a>
                            ))}
                        </motion.div>

                        {/* Progress bar */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 2, delay: 0.8, ease: 'easeOut' }}
                            style={{
                                marginTop: 32,
                                height: 2,
                                background: 'linear-gradient(90deg, #00A8E1, #00C2FF)',
                                borderRadius: 2,
                                transformOrigin: 'left',
                                maxWidth: 360,
                            }}
                        />
                    </div>

                    {/* Right: floating tech stack card */}
                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden lg:block"
                        style={{
                            background: 'rgba(26,36,47,0.9)',
                            border: '1px solid rgba(0,168,225,0.2)',
                            borderRadius: 16,
                            padding: '28px 32px',
                            minWidth: 220,
                            backdropFilter: 'blur(12px)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,168,225,0.05)',
                        }}
                    >
                        <div className="flex items-center gap-2 mb-5">
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2ECC71', display: 'block', boxShadow: '0 0 8px #2ECC71' }} />
                            <span className="font-sans font-semibold text-xs" style={{ color: '#8197A4', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                                Tech Stack
                            </span>
                        </div>
                        <div className="flex flex-col gap-3">
                            {techStack.map((tech, i) => (
                                <div key={tech} className="flex items-center gap-3">
                                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00A8E1', display: 'block', flexShrink: 0 }} />
                                    <span className="font-sans text-sm" style={{ color: i % 2 === 0 ? '#ffffff' : '#8197A4' }}>
                                        {tech}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
