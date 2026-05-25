import { motion } from 'framer-motion';
import portfolio from '../data/portfolio.config';
import { HiUser } from 'react-icons/hi';


const fadeLeft = {
    initial: { opacity: 0, x: -50 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
};

const fadeRight = {
    initial: { opacity: 0, x: 50 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
};

const About = () => {
    return (
        <section id="about" className="relative" style={{ background: '#0F171E', padding: '100px 0' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left — Avatar card */}
                    <motion.div {...fadeLeft} className="flex justify-center lg:justify-start">
                        <div
                            style={{
                                background: 'linear-gradient(135deg, #1A242F 0%, #0F171E 100%)',
                                border: '1px solid rgba(0,168,225,0.15)',
                                borderRadius: 20,
                                padding: '40px 36px',
                                textAlign: 'center',
                                boxShadow: '0 0 60px rgba(0,168,225,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
                                maxWidth: 320,
                                width: '100%',
                            }}
                        >
                            {/* Avatar */}
                            <div
                                style={{
                                    width: 120,
                                    height: 120,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #00A8E1 0%, #1A242F 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 20px',
                                    boxShadow: '0 0 40px rgba(0,168,225,0.35)',
                                    border: '2px solid rgba(0,168,225,0.3)',
                                }}
                            >
                                <HiUser size={54} color="rgba(255,255,255,0.9)" />
                            </div>


                            {/* Name */}
                            <h3 className="font-sans font-black text-white text-xl mb-1">
                                {portfolio.shortName}
                            </h3>

                            {/* Rating */}
                            <div className="flex items-center justify-center gap-1 mb-4">
                                <span className="font-sans font-bold text-lg" style={{ color: '#F5A623' }}>
                                    ★ {portfolio.cgpa}
                                </span>
                            </div>

                            {/* Available badge */}
                            <div
                                className="inline-flex items-center gap-2 mb-4"
                                style={{
                                    background: 'rgba(46,204,113,0.12)',
                                    border: '1px solid rgba(46,204,113,0.3)',
                                    borderRadius: 50,
                                    padding: '6px 16px',
                                }}
                            >
                                <span
                                    style={{
                                        width: 7,
                                        height: 7,
                                        borderRadius: '50%',
                                        background: '#2ECC71',
                                        display: 'block',
                                        boxShadow: '0 0 6px #2ECC71',
                                    }}
                                />
                                <span className="font-sans text-xs font-semibold" style={{ color: '#2ECC71' }}>
                                    Available for Internships
                                </span>
                            </div>

                            {/* College */}
                            <p className="font-sans text-xs" style={{ color: '#8197A4', lineHeight: 1.5 }}>
                                {portfolio.college}
                            </p>
                        </div>
                    </motion.div>

                    {/* Right — Info */}
                    <motion.div {...fadeRight}>
                        {/* Label */}
                        <p
                            className="font-sans font-bold tracking-widest uppercase mb-3"
                            style={{ fontSize: 11, color: '#00A8E1', letterSpacing: '0.2em' }}
                        >
                            About the Developer
                        </p>

                        {/* Name */}
                        <h2
                            className="font-sans font-black text-white mb-4"
                            style={{ fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.1 }}
                        >
                            {portfolio.name}
                        </h2>

                        {/* Bio */}
                        <p
                            className="font-sans leading-relaxed mb-6"
                            style={{ fontSize: 16, color: '#8197A4', maxWidth: 520 }}
                        >
                            {portfolio.bio}
                        </p>

                        {/* Teal separator */}
                        <div
                            style={{
                                width: 40,
                                height: 3,
                                background: 'linear-gradient(90deg, #00A8E1, #00C2FF)',
                                borderRadius: 2,
                                marginBottom: 24,
                            }}
                        />

                        {/* Stats */}
                        <div className="flex items-center gap-8 mb-8 flex-wrap">
                            {portfolio.stats.map((stat, i) => (
                                <div key={i}>
                                    <div
                                        className="font-sans font-black"
                                        style={{ fontSize: 28, color: '#00A8E1', lineHeight: 1 }}
                                    >
                                        {stat.num}
                                    </div>
                                    <div
                                        className="font-sans text-xs font-semibold mt-1"
                                        style={{ color: '#8197A4', textTransform: 'uppercase', letterSpacing: '0.12em' }}
                                    >
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Chips */}
                        <div className="flex flex-wrap gap-3">
                            {['Front-End', 'UI/UX', 'DSA', 'API Integration', 'Open Source'].map((chip) => (
                                <span
                                    key={chip}
                                    className="font-sans text-xs font-semibold"
                                    style={{
                                        border: '1px solid rgba(0,168,225,0.4)',
                                        color: '#00A8E1',
                                        borderRadius: 50,
                                        padding: '5px 14px',
                                        background: 'rgba(0,168,225,0.06)',
                                    }}
                                >
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
