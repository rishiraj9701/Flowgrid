import React from "react";

/**
 * CloudShape: soft organic vector clouds for the sky background
 */
export const CloudShape = ({ className = "", style = {}, variant = 1 }) => {
    if (variant === 1) {
        return (
            <svg
                viewBox="0 0 400 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`pointer-events-none select-none ${className}`}
                style={style}
                aria-hidden="true"
            >
                <path
                    d="M60 130 C40 130 20 115 20 90 C20 65 40 50 65 52 C75 25 105 10 140 10 C185 10 215 35 225 60 C240 50 265 50 280 62 C300 45 335 45 355 65 C375 80 375 105 365 125 C375 130 380 140 375 150 C365 165 340 170 320 165 C295 175 240 175 210 165 C175 175 110 175 80 160 C65 155 55 145 60 130 Z"
                    fill="url(#cloudGrad1)"
                    filter="blur(14px)"
                    opacity="0.92"
                />
                <defs>
                    <linearGradient id="cloudGrad1" x1="50" y1="20" x2="350" y2="160" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                        <stop offset="40%" stopColor="#ffffff" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.4" />
                    </linearGradient>
                </defs>
            </svg>
        );
    }

    if (variant === 2) {
        return (
            <svg
                viewBox="0 0 500 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`pointer-events-none select-none ${className}`}
                style={style}
                aria-hidden="true"
            >
                <path
                    d="M80 160 C50 160 30 140 30 110 C30 80 60 65 90 70 C105 35 145 15 190 15 C240 15 280 40 295 75 C315 65 345 65 365 80 C395 60 440 65 465 95 C490 120 485 150 465 170 C445 190 395 200 350 195 C300 205 220 205 170 190 C130 195 95 185 80 160 Z"
                    fill="url(#cloudGrad2)"
                    filter="blur(18px)"
                    opacity="0.88"
                />
                <defs>
                    <linearGradient id="cloudGrad2" x1="80" y1="20" x2="450" y2="190" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                        <stop offset="50%" stopColor="#f0f9ff" stopOpacity="0.75" />
                        <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.3" />
                    </linearGradient>
                </defs>
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 350 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`pointer-events-none select-none ${className}`}
            style={style}
            aria-hidden="true"
        >
            <path
                d="M50 110 C30 110 15 95 15 75 C15 55 35 45 55 48 C65 25 90 10 120 10 C155 10 180 30 190 50 C205 40 225 40 240 50 C260 38 290 40 305 58 C320 75 315 95 300 110 C280 125 230 130 190 125 C150 130 100 125 75 118 C65 115 55 112 50 110 Z"
                fill="url(#cloudGrad3)"
                filter="blur(12px)"
                opacity="0.85"
            />
            <defs>
                <linearGradient id="cloudGrad3" x1="30" y1="15" x2="310" y2="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.35" />
                </linearGradient>
            </defs>
        </svg>
    );
};

export default CloudShape;
