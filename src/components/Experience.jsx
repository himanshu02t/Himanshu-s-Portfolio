import { motion } from 'framer-motion';
import portfolio from '../data/portfolio.config';

const Experience = () => {
    const exp = portfolio.experience;

    return (
        <section id="experience" style={{ background: '#1A242F', padding: '100px 0' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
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
                        Work History
                    </p>
                    <h2
                        className="font-sans font-black text-white"
                        style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
                    >
                        Experience
                    </h2>
                </motion.div>

                {/* Experience card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    whileHover={{ boxShadow: '0 0 30px rgba(0,168,225,0.12), 0 0 0 1px rgba(0,168,225,0.15)' }}
                    style={{
                        background: 'linear-gradient(135deg, #232F3E 0%, #1A242F 100%)',
                        borderRadius: 16,
                        padding: '36px 36px 36px 44px',
                        borderLeft: '3px solid #00A8E1',
                        position: 'relative',
                        transition: 'box-shadow 0.3s ease',
                    }}
                >
                    {/* Top */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                        <div>
                            <h3 className="font-sans font-black text-white text-xl mb-1">{exp.role}</h3>
                            <p className="font-sans font-bold" style={{ color: '#00A8E1', fontSize: 15 }}>
                                {exp.org}
                            </p>
                            <p className="font-sans text-xs mt-0.5" style={{ color: '#8197A4' }}>
                                {exp.orgSub}
                            </p>
                        </div>

                        {/* Metadata pills */}
                        <div className="flex flex-wrap gap-2">
                            {[exp.type, exp.period, exp.duration].map((tag) => (
                                <span
                                    key={tag}
                                    className="font-sans text-xs font-semibold"
                                    style={{
                                        border: '1px solid rgba(0,168,225,0.35)',
                                        color: '#00A8E1',
                                        borderRadius: 50,
                                        padding: '5px 12px',
                                        background: 'rgba(0,168,225,0.06)',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Bullet points */}
                    <ul className="flex flex-col gap-3">
                        {exp.points.map((point, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span
                                    style={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: '50%',
                                        background: '#00A8E1',
                                        display: 'block',
                                        flexShrink: 0,
                                        marginTop: 7,
                                    }}
                                />
                                <p className="font-sans text-sm leading-relaxed" style={{ color: '#8197A4' }}>
                                    {point}
                                </p>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
