import { CHRISTMAS } from '../lib/season';
import { SantaCap } from './Christmas';

interface LogoProps {
  size?: number;
  className?: string;
  /** Always show the logo without the Christmas cap, e.g. on the printed catalogue. */
  plain?: boolean;
}

/** Round Bhavna Group company logo. Wears a Santa cap in the Christmas season. */
export default function Logo({ size = 44, className = '', plain = false }: LogoProps) {
  const image = (
    <img
      src="/images/logo.webp"
      alt="Bhavna Group logo"
      width={size}
      height={size}
      className={`rounded-full ${className}`}
    />
  );
  if (plain || !CHRISTMAS) return image;
  return (
    <span className="relative block shrink-0">
      {/* Slightly smaller, so the cap fits inside the header on phones. */}
      <span className="block origin-bottom scale-[0.86]">{image}</span>
      <SantaCap className="absolute left-[22%] top-[-7%] w-[58%] -rotate-6" />
    </span>
  );
}
