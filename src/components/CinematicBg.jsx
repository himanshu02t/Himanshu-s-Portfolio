const CinematicBg = () => {
    return (
        <div
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 0 }}
            aria-hidden="true"
        >
            {/* Vignette layer */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.75) 100%)',
                }}
            />
            {/* Scanlines layer */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                        'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
                    pointerEvents: 'none',
                }}
            />
        </div>
    );
};

export default CinematicBg;
