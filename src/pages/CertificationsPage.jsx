import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiDocumentText } from 'react-icons/hi';
import CinematicBg from '../components/CinematicBg';
import Cursor from '../components/Cursor';
import Navbar from '../components/Navbar';
import Certifications from '../components/Certifications';
import Footer from '../components/Footer';

const PageHero = () => (
    <div style={{
        paddingTop: '64px',
        background: 'linear-gradient(180deg, #0A1219 0%, #0F171E 100%)',
        borderBottom: '1px solid rgba(0,168,225,0.1)',
    }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                <div className="flex items-center gap-2 mb-6">
                    <Link to="/" style={{ textDecoration: 'none', color: '#8197A4', fontSize: 13 }}
                        className="font-sans font-semibold">← Home</Link>
                    <span style={{ color: '#1E3040' }}>/</span>
                    <span className="font-sans font-semibold" style={{ color: '#00A8E1', fontSize: 13 }}>Certifications</span>
                </div>
                <div className="flex items-center gap-5">
                    <div style={{
                        width: 72, height: 72, borderRadius: 18,
                        background: 'linear-gradient(135deg, rgba(0,168,225,0.2) 0%, rgba(0,168,225,0.05) 100%)',
                        border: '1px solid rgba(0,168,225,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                        <HiDocumentText size={34} color="#00A8E1" />
                    </div>
                    <div>
                        <p className="font-sans font-bold tracking-widest uppercase mb-2"
                            style={{ fontSize: 11, color: '#00A8E1', letterSpacing: '0.2em' }}>Credentials</p>
                        <h1 className="font-sans font-black text-white" style={{ fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: 1.1 }}>
                            Certifications
                        </h1>
                        <p className="font-sans mt-2" style={{ color: '#8197A4', fontSize: 16 }}>
                            Verified skills and completed learning programs.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    </div>
);

const CertificationsPage = () => (
    <div className="relative" style={{ background: '#0F171E', overflowX: 'hidden', minHeight: '100vh' }}>
        <CinematicBg />
        <Cursor />
        <div style={{ position: 'relative', zIndex: 1 }}>
            <Navbar />
            <PageHero />
            <Certifications />
            <Footer />
        </div>
    </div>
);

export default CertificationsPage;
