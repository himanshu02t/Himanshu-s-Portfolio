import { useState, useRef, useEffect } from 'react';
import portfolio from '../data/portfolio.config';
import { motion } from 'framer-motion';

const COMMANDS = {
    help: `Commands: whoami · skills · projects · experience · achievements · certs · contact · clear`,
    whoami: `Himanshu Kumar Tiwari — Front-End Dev @ Medi-Caps University (CGPA: 8.0)`,
    skills: `C/C++ · Java · JavaScript · HTML/CSS · Python · Git · MySQL · OpenAI API`,
    projects: `🎓 Internify (WIP) | 🤖 Jarvis Voice Assistant | 🎮 DreamForge`,
    experience: `IBM SkillsBuild Intern (Edunet Foundation) | Aug–Oct 2025 | Remote`,
    achievements: `🏆 SIH Round 2 · ⚡ Quasar Hackathon · 🌐 Bhasha Bandhu Hackathon`,
    certs: `C++ DSA (PW) · Java (SoloLearn) · Python Bootcamp (Udemy)`,
    contact: `📧 tiwarihimanshu0211@gmail.com | 📱 +91-6280392408`,
};

const INITIAL_HISTORY = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: COMMANDS.whoami },
    { type: 'cmd', text: 'cat contact.json' },
    {
        type: 'out',
        text: `{\n  "email": "${portfolio.email}",\n  "phone": "${portfolio.phone}",\n  "github": "${portfolio.github}"\n}`,
    },
];

const Terminal = () => {
    const [history, setHistory] = useState(INITIAL_HISTORY);
    const [input, setInput] = useState('');
    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === 'clear') {
            setHistory([]);
            setInput('');
            return;
        }

        const output = COMMANDS[cmd]
            ? COMMANDS[cmd]
            : `bash: ${cmd}: command not found. Type 'help' for available commands.`;

        setHistory((prev) => [
            ...prev,
            { type: 'cmd', text: cmd },
            { type: 'out', text: output },
        ]);
        setInput('');
    };

    return (
        <section id="terminal" style={{ background: '#0F171E', padding: '100px 0' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="mb-8"
                >
                    <p
                        className="font-sans font-bold tracking-widest uppercase mb-3"
                        style={{ fontSize: 11, color: '#00A8E1', letterSpacing: '0.2em' }}
                    >
                        Interactive CLI
                    </p>
                    <h2
                        className="font-sans font-black text-white"
                        style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
                    >
                        Try the Terminal
                    </h2>
                </motion.div>

                {/* Terminal window */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                        background: '#0a0f14',
                        borderRadius: 16,
                        overflow: 'hidden',
                        border: '1px solid #1E3040',
                        boxShadow: '0 0 40px rgba(0,168,225,0.06), 0 20px 60px rgba(0,0,0,0.6)',
                    }}
                    onClick={() => inputRef.current?.focus()}
                >
                    {/* Title bar */}
                    <div
                        style={{
                            background: '#1A242F',
                            padding: '12px 20px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            borderBottom: '1px solid #1E3040',
                        }}
                    >
                        <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#00A8E1', display: 'block' }} />
                        <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#00C2FF', display: 'block' }} />
                        <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#0082B0', display: 'block' }} />
                        <span
                            className="font-mono text-xs ml-4"
                            style={{ color: '#8197A4', letterSpacing: '0.05em' }}
                        >
                            HIMANSHU@PORTFOLIO ~ bash
                        </span>
                    </div>

                    {/* Output area */}
                    <div
                        style={{
                            padding: '20px 24px',
                            minHeight: 320,
                            maxHeight: 400,
                            overflowY: 'auto',
                            fontFamily: 'Fira Code, monospace',
                            fontSize: 13,
                            lineHeight: 1.7,
                        }}
                    >
                        {history.map((entry, i) => (
                            <div key={i} style={{ marginBottom: 4 }}>
                                {entry.type === 'cmd' ? (
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <span style={{ color: '#8197A4', userSelect: 'none' }}>{'>'}</span>
                                        <span style={{ color: '#00A8E1' }}>{entry.text}</span>
                                    </div>
                                ) : (
                                    <pre
                                        style={{
                                            color: '#8197A4',
                                            whiteSpace: 'pre-wrap',
                                            wordBreak: 'break-word',
                                            marginLeft: 16,
                                            marginBottom: 8,
                                        }}
                                    >
                                        {entry.text}
                                    </pre>
                                )}
                            </div>
                        ))}
                        <div ref={bottomRef} />

                        {/* Active input line */}
                        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 4 }}>
                            <span style={{ color: '#8197A4', fontFamily: 'Fira Code, monospace' }}>{'>'}</span>
                            <input
                                ref={inputRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    outline: 'none',
                                    color: '#00A8E1',
                                    fontFamily: 'Fira Code, monospace',
                                    fontSize: 13,
                                    flex: 1,
                                    caretColor: '#00A8E1',
                                }}
                                placeholder="type a command..."
                                autoFocus
                                spellCheck={false}
                                autoComplete="off"
                            />
                            {/* Blinking cursor */}
                            <span
                                style={{
                                    display: 'inline-block',
                                    width: 8,
                                    height: 15,
                                    background: '#00A8E1',
                                    animation: 'blink 1s step-end infinite',
                                    verticalAlign: 'middle',
                                }}
                            />
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Terminal;
