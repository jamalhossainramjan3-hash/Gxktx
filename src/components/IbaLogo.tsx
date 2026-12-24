import React, { useId } from 'react';

interface IbaLogoProps {
  size?: number;
  className?: string;
}

export const IbaLogo: React.FC<IbaLogoProps> = ({ size = 36, className = '' }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bgId = `iba-bg-${uid}`;
  const glowId = `iba-glow-${uid}`;
  const accentId = `iba-accent-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="IBA"
    >
      <defs>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="55%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="32%" r="58%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.16" />
          <stop offset="60%" stopColor="#6366f1" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#090d16" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={accentId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <rect width="512" height="512" rx="112" fill={`url(#${bgId})`} />
      <rect width="512" height="512" rx="112" fill={`url(#${glowId})`} />
      <rect
        x="12"
        y="12"
        width="488"
        height="488"
        rx="100"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.09"
        strokeWidth="2.5"
      />

      <path d="M 256 118 L 265 130 L 256 142 L 247 130 Z" fill={`url(#${accentId})`} />
      <path d="M 251 153 L 208 138 L 208 148 L 251 163 Z" fill={`url(#${accentId})`} />
      <path d="M 261 153 L 304 138 L 304 148 L 261 163 Z" fill={`url(#${accentId})`} />

      <rect x="101" y="192" width="28" height="148" rx="3" fill="#ffffff" />
      <path
        fillRule="evenodd"
        d="M 157 192 H 217 C 245 192 259 207 259 230 C 259 246 250 257 238 262 C 254 267 265 280 265 299 C 265 325 248 340 218 340 H 157 Z M 185 216 V 252 H 214 C 226 252 232 245 232 234 C 232 223 226 216 214 216 Z M 185 274 V 316 H 217 C 230 316 237 308 237 295 C 237 282 230 274 217 274 Z"
        fill="#ffffff"
      />
      <path
        fillRule="evenodd"
        d="M 331 192 H 363 L 411 340 H 382 L 372 309 H 322 L 312 340 H 283 Z M 347 228 L 328 287 H 366 Z"
        fill="#ffffff"
      />

      <rect x="196" y="368" width="120" height="5" rx="2.5" fill={`url(#${accentId})`} opacity="0.92" />
    </svg>
  );
};
