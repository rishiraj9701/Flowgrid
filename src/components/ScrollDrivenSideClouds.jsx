import { useState, useEffect } from "react";
import CompactSideCloud from "./CompactSideCloud";

/**
 * ScrollDrivenSideClouds:
 * Provides two small, crisp, symmetrical side clouds stationed on the viewport flanks:
 * 1. Stationed prominently in Hero view (top = 22%, opacity = 1).
 * 2. As user scrolls down past the hero (scrollY: 0 -> 450px), clouds drift outward (left/right) and smoothly fade to 0.
 * 3. In middle paper content and bottom closing CTA / footer area, clouds remain hidden.
 * 4. Fixed z-index: 20 (above canvas gradient, beneath interactive modals/navbar).
 * 5. Responsive width (w-48 sm:w-64 lg:w-80) with overflow-hidden containment.
 */
export const ScrollDrivenSideClouds = () => {
    const [motion, setMotion] = useState({
        opacity: 1,
        leftX: 0,
        rightX: 0,
        translateY: 0,
    });
    const [isReduced, setIsReduced] = useState(false);

    useEffect(() => {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
            setIsReduced(true);
            return;
        }

        const handleScroll = () => {
            const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;

            let opacity = 0;
            let leftX = 0;
            let rightX = 0;
            let translateY = 0;

            // Region 1: In Hero Section (0px to 550px of scroll)
            if (scrollY < 550) {
                const ratio = Math.min(scrollY / 450, 1); // 0 at top, 1 by 450px
                opacity = 1 - ratio;
                leftX = -ratio * 120; // drift out to the left
                rightX = ratio * 120; // drift out to the right
                translateY = -ratio * 35; // gentle upward float
            }
            // Region 2: Below Hero (Middle content, pre-footer CTA & footer — clouds remain completely hidden)
            else {
                opacity = 0;
                leftX = -120;
                rightX = 120;
            }

            setMotion({
                opacity,
                leftX,
                rightX,
                translateY,
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    if (isReduced) {
        return (
            <div className="fixed inset-x-0 top-36 sm:top-44 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
                <div className="absolute -left-6 sm:left-0 w-48 sm:w-64 lg:w-80 opacity-95">
                    <CompactSideCloud />
                </div>
                <div className="absolute -right-6 sm:right-0 w-48 sm:w-64 lg:w-80 opacity-95">
                    <CompactSideCloud isRight />
                </div>
            </div>
        );
    }

    return (
        <div
            className="fixed inset-x-0 top-32 sm:top-40 pointer-events-none z-20 overflow-hidden"
            style={{
                opacity: motion.opacity,
                transition: "opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            aria-hidden="true"
        >
            {/* Left Edge Compact Cloud */}
            <div
                className="absolute -left-8 sm:-left-4 lg:left-0 w-48 sm:w-64 lg:w-80"
                style={{
                    transform: `translate3d(${motion.leftX}px, ${motion.translateY}px, 0)`,
                    transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
            >
                <CompactSideCloud />
            </div>

            {/* Right Edge Compact Cloud */}
            <div
                className="absolute -right-8 sm:-right-4 lg:right-0 w-48 sm:w-64 lg:w-80"
                style={{
                    transform: `translate3d(${motion.rightX}px, ${motion.translateY}px, 0)`,
                    transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
            >
                <CompactSideCloud isRight />
            </div>
        </div>
    );
};

export default ScrollDrivenSideClouds;
