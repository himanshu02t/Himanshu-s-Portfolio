import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MdEmail } from 'react-icons/md';
import { BsTelephoneFill } from 'react-icons/bs';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import portfolio from '../data/portfolio.config';

const contactLinks = [
    {
        icon: <MdEmail size={20} />,
        label: 'Email',
        value: portfolio.email,
        href: `mailto:${portfolio.email}`,
    },
    {
        icon: <BsTelephoneFill size={18} />,
        label: 'Phone',
        value: portfolio.phone,
        href: `tel:${portfolio.phone}`,
    },
    {
        icon: <FaGithub size={20} />,
        label: 'GitHub',
        value: 'himanshu02t',
        href: portfolio.github,
    },
    {
        icon: <FaLinkedin size={20} />,
        label: 'LinkedIn',
        value: 'Himanshu Kumar Tiwari',
        href: portfolio.linkedin,
    },
];

const Contact = () => {
    const formRef = useRef(null);
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await emailjs.send(
                portfolio.emailjs.serviceId,
                portfolio.emailjs.templateId,
                {
                    from_name: form.name,
                    from_email: form.email,
                    subject: form.subject,
                    message: form.message,
                    to_email: portfolio.email,
                },
                portfolio.emailjs.publicKey
            );
            setStatus('sent');
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    const inputStyle = {
        width: '100%',
        background: '#1A242F',
        border: '1px solid #1E3040',
        borderRadius: 4,
        padding: '12px 14px',
        color: '#ffffff',
        fontFamily: 'Nunito Sans, sans-serif',
        fontSize: 14,
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
    };

    const labelStyle = {
        display: 'block',
        fontFamily: 'Nunito Sans, sans-serif',
        fontSize: 10,
        fontWeight: 700,
        color: '#00A8E1',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        marginBottom: 6,
    };

    return (
        <section id="contact" style={{ background: '#0F171E', padding: '100px 0' }}>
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
                        Get In Touch
                    </p>
                    <h2
                        className="font-sans font-black text-white"
                        style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
                    >
                        Contact Me
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left — contact links */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="flex flex-col gap-4"
                    >
                        <p className="font-sans text-sm leading-relaxed mb-4" style={{ color: '#8197A4', maxWidth: 400 }}>
                            I'm currently open to internship opportunities and collaborative projects. Feel free to reach out!
                        </p>

                        {contactLinks.map((link) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                target={link.label === 'GitHub' || link.label === 'LinkedIn' ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                whileHover={{ x: 6, borderLeftColor: '#00A8E1', boxShadow: '0 4px 20px rgba(0,168,225,0.1)' }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 16,
                                    background: 'linear-gradient(135deg, #1A242F, #0F171E)',
                                    border: '1px solid #1E3040',
                                    borderLeft: '3px solid transparent',
                                    borderRadius: 10,
                                    padding: '16px 20px',
                                    textDecoration: 'none',
                                    transition: 'all 0.25s ease',
                                }}
                            >
                                <span style={{ color: '#00A8E1' }}>{link.icon}</span>
                                <div>
                                    <p className="font-sans font-bold text-xs uppercase tracking-widest" style={{ color: '#8197A4', letterSpacing: '0.12em' }}>
                                        {link.label}
                                    </p>
                                    <p className="font-sans text-sm font-semibold text-white mt-0.5">{link.value}</p>
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Right — form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label style={labelStyle}>Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="contact-name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                        style={inputStyle}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = '#00A8E1';
                                            e.target.style.boxShadow = '0 0 0 3px rgba(0,168,225,0.1)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = '#1E3040';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    />
                                </div>
                                <div>
                                    <label style={labelStyle}>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="contact-email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                        style={inputStyle}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = '#00A8E1';
                                            e.target.style.boxShadow = '0 0 0 3px rgba(0,168,225,0.1)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = '#1E3040';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={labelStyle}>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    id="contact-subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="Internship Opportunity"
                                    style={inputStyle}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = '#00A8E1';
                                        e.target.style.boxShadow = '0 0 0 3px rgba(0,168,225,0.1)';
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = '#1E3040';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                />
                            </div>

                            <div>
                                <label style={labelStyle}>Message</label>
                                <textarea
                                    name="message"
                                    id="contact-message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="Hi Himanshu, I came across your portfolio..."
                                    style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = '#00A8E1';
                                        e.target.style.boxShadow = '0 0 0 3px rgba(0,168,225,0.1)';
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = '#1E3040';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status === 'sending'}
                                whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0,168,225,0.3)' }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    width: '100%',
                                    background: status === 'sent' ? '#2ECC71' : '#00A8E1',
                                    color: '#0F171E',
                                    border: 'none',
                                    borderRadius: 4,
                                    padding: '14px',
                                    fontFamily: 'Nunito Sans, sans-serif',
                                    fontWeight: 700,
                                    fontSize: 15,
                                    cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                                    transition: 'background 0.3s',
                                }}
                            >
                                {status === 'idle' && 'Send Message ▶'}
                                {status === 'sending' && 'Sending...'}
                                {status === 'sent' && '✓ Message Sent!'}
                                {status === 'error' && 'Error — Try Again'}
                            </motion.button>

                            {status === 'error' && (
                                <p className="font-sans text-xs text-center" style={{ color: '#FF6B6B' }}>
                                    Something went wrong. Please try emailing directly at {portfolio.email}
                                </p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
