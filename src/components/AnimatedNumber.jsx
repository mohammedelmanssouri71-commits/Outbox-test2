import { useEffect, useState, useRef } from "react";

export default function AnimatedNumber({ numberString, className }) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    const numericPart = parseInt(numberString.replace(/\D/g, ""), 10) || 0;
    const suffix = numberString.replace(/[0-9\s]/g, "");

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        
        const end = numericPart;
        const duration = 2000;
        let startTime = null;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            
            // ease-out cubic function for a smooth slow down
            const easeOutProgress = 1 - Math.pow(1 - Math.min(progress / duration, 1), 3);
            const current = Math.floor(easeOutProgress * end);
            
            setCount(current);
            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };
        requestAnimationFrame(animate);
    }, [isVisible, numericPart]);

    // Format number with spaces (e.g., 12000 -> 12 000)
    const formattedCount = count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

    return (
        <span className={className} ref={ref}>
            {formattedCount}{suffix}
        </span>
    );
}
