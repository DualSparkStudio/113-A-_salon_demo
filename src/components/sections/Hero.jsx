import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, Play } from 'lucide-react';
import { stats, heroMarqueeItems, heroShowcase, heroPoster } from '../../data/siteData';
import TextReveal from '../ui/TextReveal';
import FloatingOrbs from '../ui/FloatingOrbs';
import Marquee from '../ui/Marquee';
import MagneticButton from '../ui/MagneticButton';
import TiltCard from '../ui/TiltCard';

function HeroShowcaseCard({ card, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 25 });

  return (
    <motion.div
      className={`absolute ${card.className}`}
      style={{ zIndex: card.zIndex, rotateX, rotateY, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, y: 80, rotateZ: card.rotate - 15, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, rotateZ: card.rotate, scale: 1 }}
      transition={{ delay: card.delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div
        animate={{ y: [0, -10 - index * 3, 0] }}
        transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="hero-card-3d rounded-2xl overflow-hidden border border-luxury-gold/25">
          <img
            src={card.src}
            alt={card.alt}
            className="w-full h-full object-cover aspect-[3/4]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-white/30 via-transparent to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col overflow-hidden hero-section"
    >
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <img
          src={heroPoster}
          alt="Lumière Salon interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#f7f5f2]/92 via-[#f7f5f2]/75 to-[#ede8e3]/88" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_30%,rgba(196,133,138,0.15),transparent)]" />
        <div className="hero-grain absolute inset-0" />
      </motion.div>

      <FloatingOrbs />

      <motion.div
        className="absolute right-[8%] top-[18%] w-72 h-72 md:w-96 md:h-96 rounded-full border border-luxury-gold/20 pointer-events-none hidden lg:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-4 rounded-full border border-dashed border-luxury-accent/30" />
      </motion.div>

      <div className="relative z-20 pt-24 border-b border-luxury-border">
        <Marquee items={heroMarqueeItems} speed={35} className="py-3" />
      </div>

      <motion.div
        className="relative z-10 flex-1 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center py-12 lg:py-16"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="order-2 lg:order-1">
          <motion.div
            className="inline-flex items-center gap-3 glass rounded-full px-5 py-2 mb-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-luxury-gold"
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
            <span className="text-xs tracking-[0.25em] uppercase text-luxury-cream">
              Beverly Hills · Est. 2014
            </span>
            <Sparkles size={14} className="text-luxury-accent" />
          </motion.div>

          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tight">
            <TextReveal text="Modern Beauty" className="block text-luxury-white" delay={0.35} />
            <span className="block mt-1">
              <TextReveal text="& Hair" className="text-luxury-white/90" delay={0.55} />
              <span className="hero-outline-text italic ml-2 md:ml-4">Experience</span>
            </span>
          </h1>

          <motion.p
            className="mt-8 text-base md:text-lg text-luxury-cream max-w-md font-light leading-relaxed"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Soft, refined, and effortlessly beautiful. Bespoke treatments in a calm modern space
            designed for your best self.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8 }}
          >
            <MagneticButton href="#booking" variant="primary">
              Book Now
              <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton href="#services" variant="outline">
              <Play size={16} className="fill-current" />
              Explore Services
            </MagneticButton>
          </motion.div>

          <motion.div
            className="mt-14 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            {stats.map((stat) => (
              <TiltCard key={stat.label} intensity={8} scale={1.03} className="flex-shrink-0">
                <div className="glass rounded-2xl px-5 py-4 min-w-[130px]">
                  <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-luxury-gold">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="text-[10px] text-luxury-cream tracking-widest uppercase mt-0.5">
                    {stat.label}
                  </p>
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="order-1 sm:hidden flex gap-3 overflow-x-auto pb-2 snap-x"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {heroShowcase.map((card) => (
            <div
              key={card.alt}
              className="snap-center shrink-0 w-40 h-52 rounded-xl overflow-hidden hero-card-3d"
            >
              <img src={card.src} alt={card.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </motion.div>

        <div className="order-1 lg:order-2 relative h-[420px] sm:h-[480px] lg:h-[560px] hidden sm:block">
          <div className="absolute inset-0" style={{ perspective: 1200 }}>
            {heroShowcase.map((card, i) => (
              <HeroShowcaseCard key={card.alt} card={card} index={i} />
            ))}
          </div>
          <motion.div
            className="absolute bottom-12 left-0 glass rounded-2xl px-5 py-4 z-40"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, type: 'spring' }}
          >
            <p className="text-xs text-luxury-accent tracking-widest uppercase">Award Winning</p>
            <p className="font-[family-name:var(--font-display)] text-lg text-luxury-white mt-0.5">
              Best Modern Salon 2025
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative z-20 border-t border-luxury-border">
        <Marquee items={heroMarqueeItems} speed={40} direction="right" className="py-3 opacity-70" />
      </div>

      <motion.div
        className="absolute bottom-28 lg:bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-luxury-cream">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-luxury-gold/60 to-transparent" />
      </motion.div>
    </section>
  );
}
