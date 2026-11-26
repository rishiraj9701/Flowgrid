import React, { useState, useEffect, useRef } from "react";

/**
 * HeroDashboardTilt:
 * Provides a light, scroll-driven 3D straightening effect for the hero dashboard preview:
 * - At top of page (scrollY = 0): Dashboard starts slightly pushed backward from the top edge
 *   with perspective (e.g. 1200px) and a subtle 3D tilt (rotateX: 18deg, scale: 0.96).
 * - As user scrolls down past the hero (scrollY: 0 -> 400px): Smoothly transitions to 0deg rotateX,
 *   1.0 scale, and settled 3D alignment.
 * - When `prefers-reduced-motion` is active: renders immediately straight (0deg, 1.0 scale).
 * - GPU-composited (`transform: perspective(...) rotateX(...) scale(...)`), zero layout jank.
 */
export const HeroDashboardTilt = ({ children, className = "" }) => {
    const containerRef = useRef(null);
    const [tilt, setTilt] = useState({
        rotateX: 18,
        scale: 0.96,
        translateY: 0,
    });
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
            setReducedMotion(true);
            return;
        }

        const handleScroll = () => {
            const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
            // Straightens progressively across the first 380px of scroll
            const progress = Math.min(Math.max(scrollY / 380, 0), 1);

            // Easing curve (ease-out cubic)
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            // Rotate from 18deg down to 0deg
            const currentRotateX = 18 * (1 - easeProgress);
            // Scale from 0.96 up to 1.0
            const currentScale = 0.96 + 0.04 * easeProgress;
            // Subtle upward settling
            const currentTranslateY = 10 * (1 - easeProgress);

            setTilt({
                rotateX: currentRotateX,
                scale: currentScale,
                translateY: currentTranslateY,
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (reducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <div
            ref={containerRef}
            className={`w-full ${className}`}
            style={{
                perspective: "1200px",
                perspectiveOrigin: "50% 20%",
            }}
        >
            <div
                style={{
                    transform: `rotateX(${tilt.rotateX.toFixed(2)}deg) scale(${tilt.scale.toFixed(3)}) translate3d(0, ${tilt.translateY.toFixed(1)}px, 0)`,
                    transformOrigin: "50% 0%",
                    transition: "transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)",
                    willChange: "transform",
                }}
            >
                {children}
            </div>
        </div>
    );
};

export default HeroDashboardTilt;
