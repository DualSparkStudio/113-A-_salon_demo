import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-luxury-gold text-white hover:bg-[#b8757b] shadow-lg shadow-luxury-gold/25',
  outline:
    'border border-luxury-gold/40 text-luxury-white hover:bg-luxury-gold/10 hover:border-luxury-gold',
  ghost: 'text-luxury-cream hover:bg-luxury-muted/50',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 cursor-pointer';

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
