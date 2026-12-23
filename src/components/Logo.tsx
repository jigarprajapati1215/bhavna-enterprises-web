import { useId } from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

/** Circular dark-navy BG / BHAVNA GROUP badge. */
export default function Logo({ size = 44, className = '' }: LogoProps) {
  const uid = useId().replace(/:/g, '');
  const topId = `bg-top-${uid}`;
  const botId = `bg-bot-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Bhavna Group logo"
    >
      <defs>
        <path id={topId} d="M 60,60 m -40,0 a 40,40 0 1,1 80,0" />
        <path id={botId} d="M 60,60 m -49,0 a 49,49 0 1,0 98,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#0F172A" />
      <circle cx="60" cy="60" r="54" fill="none" stroke="#2563EB" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="31" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
      <text fontSize="10.5" fontWeight="700" fill="#FFFFFF" letterSpacing="3">
        <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
          BHAVNA GROUP
        </textPath>
      </text>
      <text fontSize="8.5" fontWeight="600" fill="#93C5FD" letterSpacing="3.4">
        <textPath href={`#${botId}`} startOffset="50%" textAnchor="middle">
          EST. 1970
        </textPath>
      </text>
      <circle cx="13.5" cy="60" r="1.8" fill="#2563EB" />
      <circle cx="106.5" cy="60" r="1.8" fill="#2563EB" />
      <text
        x="60"
        y="71"
        textAnchor="middle"
        fontSize="31"
        fontWeight="800"
        fill="#FFFFFF"
        letterSpacing="-1"
        fontFamily="Inter, system-ui, sans-serif"
      >
        BG
      </text>
    </svg>
  );
}