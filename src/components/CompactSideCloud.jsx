import React, { useId } from "react";

/**
 * CompactSideCloud:
 * Crisp, puffy cumulus side-cloud accent with distinct white puffs, sharp contours,
 * and high contrast against the sky gradient (matching image_3711fd.jpg).
 */
export const CompactSideCloud = ({ className = "", style = {}, isRight = false }) => {
    const rawId = useId().replace(/:/g, "_");
    const uniqueGradId = `cumulusGrad_${rawId}_${isRight ? "r" : "l"}`;
    const uniqueFilterId = `cumulusFilter_${rawId}_${isRight ? "r" : "l"}`;

    return (
        <svg
            viewBox="0 0 380 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`pointer-events-none select-none drop-shadow-[0_8px_20px_rgba(255,255,255,0.4)] ${className}`}
            style={{
                transform: isRight ? "scaleX(-1)" : "none",
                ...style,
            }}
            aria-hidden="true"
        >
            <defs>
                <linearGradient id={uniqueGradId} x1="180" y1="20" x2="180" y2="210" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                    <stop offset="70%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="88%" stopColor="#f4f9fd" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.6" />
                </linearGradient>
                <filter id={uniqueFilterId} x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
                </filter>
            </defs>

            {/* Subtle soft backdrop edge */}
            <path
                d="M50 160 C35 160 20 145 20 125 C20 105 35 90 55 90 C60 65 85 45 115 45 C130 45 145 52 155 62 C170 40 200 25 235 25 C280 25 320 55 330 98 C348 102 360 118 360 138 C360 160 342 178 320 178 C305 178 100 178 50 160 Z"
                fill="#ffffff"
                opacity="0.4"
                filter={`url(#${uniqueFilterId})`}
            />

            {/* Main Crisp Cumulus Billows */}
            <g fill={`url(#${uniqueGradId})`}>
                {/* Far left puff */}
                <circle cx="65" cy="135" r="42" />
                {/* Lower shelf */}
                <ellipse cx="190" cy="155" rx="145" ry="42" />
                {/* Left-center billow */}
                <circle cx="120" cy="100" r="52" />
                {/* Main high central billow */}
                <circle cx="205" cy="80" r="68" />
                {/* Secondary high billow */}
                <circle cx="270" cy="95" r="54" />
                {/* Far right puff */}
                <circle cx="315" cy="135" r="42" />
                {/* Soft top puffs */}
                <circle cx="165" cy="65" r="46" />
                <circle cx="240" cy="65" r="44" />
            </g>

            {/* Crisp Pure White Surface Highlights */}
            <ellipse cx="205" cy="55" rx="42" ry="22" fill="#ffffff" opacity="0.9" />
            <ellipse cx="150" cy="65" rx="30" ry="18" fill="#ffffff" opacity="0.85" />
            <ellipse cx="260" cy="75" rx="32" ry="18" fill="#ffffff" opacity="0.8" />
            <ellipse cx="105" cy="95" rx="28" ry="16" fill="#ffffff" opacity="0.8" />
        </svg>
    );
};

export default CompactSideCloud;
