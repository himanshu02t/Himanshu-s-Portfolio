import { useState, useEffect, useRef } from 'react';

export function useTyping(phrases, typingSpeed = 80, deletingSpeed = 40, pauseMs = 1800) {
    const [text, setText] = useState('');
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const currentPhrase = phrases[phraseIndex];

        const tick = () => {
            if (!isDeleting) {
                if (text.length < currentPhrase.length) {
                    setText(currentPhrase.slice(0, text.length + 1));
                    timeoutRef.current = setTimeout(tick, typingSpeed);
                } else {
                    timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseMs);
                }
            } else {
                if (text.length > 0) {
                    setText(currentPhrase.slice(0, text.length - 1));
                    timeoutRef.current = setTimeout(tick, deletingSpeed);
                } else {
                    setIsDeleting(false);
                    setPhraseIndex((prev) => (prev + 1) % phrases.length);
                }
            }
        };

        timeoutRef.current = setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
        return () => clearTimeout(timeoutRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, isDeleting, phraseIndex]);

    return text;
}
