import CinematicBg from '../components/CinematicBg';
import Cursor from '../components/Cursor';
import Navbar from '../components/Navbar';
import Terminal from '../components/Terminal';
import Footer from '../components/Footer';

const TerminalPage = () => (
    <div className="relative" style={{ background: '#0F171E', overflowX: 'hidden', minHeight: '100vh' }}>
        <CinematicBg />
        <Cursor />
        <div style={{ position: 'relative', zIndex: 1 }}>
            <Navbar />
            <div style={{ paddingTop: '64px' }}>
                <Terminal />
            </div>
            <Footer />
        </div>
    </div>
);

export default TerminalPage;
