import { motion } from 'framer-motion';

const orbs = [
  { size: 420, x: '10%', y: '15%', delay: 0, duration: 14 },
  { size: 280, x: '75%', y: '25%', delay: 2, duration: 18 },
  { size: 360, x: '55%', y: '70%', delay: 4, duration: 16 },
  { size: 200, x: '85%', y: '80%', delay: 1, duration: 12 },
];

export default function FloatingOrbs({ className = '' }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background:
              'radial-gradient(circle, rgba(196,133,138,0.18) 0%, rgba(143,168,155,0.08) 40%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            delay: orb.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
