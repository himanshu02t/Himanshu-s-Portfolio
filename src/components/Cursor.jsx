import { useEffect, useRef, useState } from 'react';

const Cursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;
        let animFrame;

        const onMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = `${mouseX}px`;
            dot.style.top = `${mouseY}px`;
        };

        const lerp = (a, b, t) => a + (b - a) * t;

        const animate = () => {
            ringX = lerp(ringX, mouseX, 0.12);
            ringY = lerp(ringY, mouseY, 0.12);
            ring.style.left = `${ringX}px`;
            ring.style.top = `${ringY}px`;
            animFrame = requestAnimationFrame(animate);
        };

        const addHover = () => setHovered(true);
        const removeHover = () => setHovered(false);
        const hideCursor = () => setHidden(true);
        const showCursor = () => setHidden(false);

        window.addEventListener('mousemove', onMove);
        animFrame = requestAnimationFrame(animate);

        const attachListeners = () => {
            // Interactive elements — grow ring
            const interactives = document.querySelectorAll('a, button, [data-hover]');
            interactives.forEach((el) => {
                el.addEventListener('mouseenter', addHover);
                el.addEventListener('mouseleave', removeHover);
            });
            // Skill cards etc — hide cursor entirely so it doesn't block the effects
            const cards = document.querySelectorAll('[data-hide-cursor]');
            cards.forEach((el) => {
                el.addEventListener('mouseenter', hideCursor);
                el.addEventListener('mouseleave', showCursor);
            });
        };

        attachListeners();

        const observer = new MutationObserver(attachListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', onMove);
            cancelAnimationFrame(animFrame);
            observer.disconnect();
        };
    }, []);

    const opacity = hidden ? 0 : 0.9;

    return (
        <>
            {/* Small dot */}
            <div
                ref={dotRef}
                style={{
                    position: 'fixed',
                    width: hovered ? '6px' : '8px',
                    height: hovered ? '6px' : '8px',
                    borderRadius: '50%',
                    background: '#00A8E1',
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    transition: 'width 0.2s, height 0.2s, opacity 0.2s',
                    opacity,
                }}
            />
            {/* Outer ring */}
            <div
                ref={ringRef}
                style={{
                    position: 'fixed',
                    width: hovered ? '44px' : '32px',
                    height: hovered ? '44px' : '32px',
                    borderRadius: '50%',
                    border: `1.5px solid rgba(0,168,225,${hovered ? 0.6 : 0.35})`,
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                    zIndex: 9998,
                    transition: 'width 0.25s, height 0.25s, opacity 0.2s, border 0.2s',
                    opacity,
                }}
            />
        </>
    );
};

export default Cursor;
