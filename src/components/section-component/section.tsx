import { useEffect, useState, useRef, ReactNode } from "react";
import { motion, useAnimation, AnimationControls } from "framer-motion";

// Define the props type for the Section component
interface SectionProps {
    children: ReactNode;
    id: string;
    className?: string;
}

const Section: React.FC<SectionProps> = ({ children, id, className }) => {
    const controls: AnimationControls = useAnimation();
    const [inView, setInView] = useState<boolean>(false);
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.3 } // Adjust threshold to control when the animation starts
        );

        if (ref.current) observer.observe(ref.current);

        // Cleanup observer on unmount
        return () => observer.disconnect();
    }, []);

    // Trigger animation when section is in view
    useEffect(() => {
        if (inView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [inView, controls]);

    return (
        <motion.div
            ref={ref}
            id={id}
            initial="hidden"
            animate={controls}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default Section;
