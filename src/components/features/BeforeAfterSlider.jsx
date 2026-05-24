import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { GripVertical } from 'lucide-react';
import { beforeAfter } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const [ref, inView] = useInView();

  const handleMove = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, x)));
  };

  return (
    <section className="py-24 md:py-32 bg-luxury-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Transformations"
          title="Before & After"
          subtitle="Witness the artistry. Drag the slider to reveal stunning transformations."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div
            ref={containerRef}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-col-resize select-none luxury-border-glow"
            onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
            onTouchMove={(e) => handleMove(e.touches[0].clientX)}
            onClick={(e) => handleMove(e.clientX)}
          >
            <LazyImage
              src={beforeAfter.after}
              alt="After transformation"
              className="absolute inset-0 h-full"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <LazyImage
                src={beforeAfter.before}
                alt="Before transformation"
                className="absolute inset-0 h-full"
              />
            </div>

            <div
              className="absolute top-0 bottom-0 w-0.5 bg-luxury-gold shadow-lg shadow-luxury-gold/50"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-luxury-gold flex items-center justify-center shadow-xl">
                <GripVertical size={18} className="text-white" />
              </div>
            </div>

            <span className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-xs text-luxury-white tracking-wide z-10">
              Before
            </span>
            <span className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-xs text-luxury-white tracking-wide z-10">
              After
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
