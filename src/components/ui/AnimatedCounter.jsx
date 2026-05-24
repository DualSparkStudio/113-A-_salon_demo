import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function AnimatedCounter({ value, suffix = '', duration = 2, inView }) {
  const spring = useSpring(0, { duration: duration * 1000, bounce: 0 });
  const display = useTransform(spring, (v) => {
    if (value >= 10000) {
      const k = Math.floor(v / 1000);
      return k >= 10 ? `${k}k` : `${(v / 1000).toFixed(0)}k`;
    }
    if (value >= 1000) return `${Math.floor(v / 1000)}k`;
    return Math.floor(v).toString();
  });
  const [text, setText] = useState('0');

  useEffect(() => {
    if (inView) spring.set(value);
  }, [inView, value, spring]);

  useEffect(() => {
    const unsub = display.on('change', (v) => setText(v));
    return unsub;
  }, [display]);

  return (
    <motion.span className="tabular-nums">
      {text}
      {suffix}
    </motion.span>
  );
}
