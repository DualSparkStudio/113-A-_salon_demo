import { motion } from 'framer-motion';

export default function TextReveal({
  text,
  className = '',
  delay = 0,
  as: Tag = 'span',
  splitBy = 'words',
}) {
  const parts = splitBy === 'chars' ? text.split('') : text.split(' ');

  return (
    <Tag className={className} style={{ perspective: 1200 }}>
      {parts.map((part, i) => (
        <span key={`${part}-${i}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: '110%', rotateX: -55 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              delay: delay + i * (splitBy === 'chars' ? 0.03 : 0.07),
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'bottom center' }}
          >
            {part}
            {splitBy === 'words' && i < parts.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
