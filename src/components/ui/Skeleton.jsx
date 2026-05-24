export default function Skeleton({ className = '' }) {
  return (
    <div
      className={`animate-pulse bg-gradient-to-r from-luxury-dark via-luxury-gold/10 to-luxury-dark bg-[length:200%_100%] ${className}`}
      style={{ animation: 'shimmer 1.5s infinite' }}
      aria-hidden="true"
    />
  );
}
