interface LogoProps {
  size?: number;
  className?: string;
}

/** Round Bhavna Group company logo. */
export default function Logo({ size = 44, className = '' }: LogoProps) {
  return (
    <img
      src="/images/logo.webp"
      alt="Bhavna Group logo"
      width={size}
      height={size}
      className={`rounded-full ${className}`}
    />
  );
}
