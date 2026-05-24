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
      className="relative flex flex-col overflow-hidden hero-section lg:min-h-[100dvh]"
    >
      {/* Background — spans full section */}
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

      {/* Top marquee — desktop only */}
      <div className="relative z-20 hidden lg:block border-b border-luxury-border pt-24">
        <Marquee items={heroMarqueeItems} speed={35} className="py-3" />
      </div>

      {/* Main hero — mobile: fixed height + pt; tablet/desktop: flexible */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
          h-[min(50dvh,340px)] pt-[4.5rem]
          md:h-auto md:pt-20 md:pb-8
          lg:flex-1 lg:h-auto lg:pt-0 lg:pb-0 lg:py-16"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="h-full md:h-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8 lg:gap-8 items-center">
          {/* Copy */}
          <div className="flex flex-col justify-center min-h-0 md:order-1 lg:order-1">
            <motion.div
              className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 mb-3 md:mb-6 lg:mb-8 w-fit max-w-full"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-luxury-gold shrink-0"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <span className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.25em] uppercase text-luxury-cream truncate">
                Beverly Hills · Est. 2014
              </span>
              <Sparkles size={12} className="text-luxury-accent shrink-0" />
            </motion.div>

            <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,5.5vw,4.5rem)] font-semibold leading-[1.08] tracking-tight">
              <TextReveal text="Modern Beauty" className="block text-luxury-white" delay={0.35} />
              <span className="block mt-0.5 md:mt-1">
                <TextReveal text="& Hair" className="text-luxury-white/90" delay={0.55} />
                <span className="hero-outline-text italic ml-1 md:ml-4 text-[clamp(1.65rem,5.5vw,4.5rem)]">
                  Experience
                </span>
              </span>
            </h1>

            <motion.p
              className="mt-3 md:mt-6 lg:mt-8 text-sm md:text-base lg:text-lg text-luxury-cream max-w-md font-light leading-relaxed line-clamp-2 md:line-clamp-none"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              Soft, refined, and effortlessly beautiful. Bespoke treatments in a calm modern space.
            </motion.p>

            <motion.div
              className="mt-4 md:mt-8 lg:mt-10 flex flex-wrap gap-2 md:gap-4"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.8 }}
            >
              <MagneticButton href="#booking" variant="primary" className="!px-5 !py-3 text-xs md:!px-8 md:!py-4 md:text-sm">
                Book Now
                <ArrowRight size={16} className="md:w-[18px] md:h-[18px]" />
              </MagneticButton>
              <MagneticButton href="#services" variant="outline" className="!px-5 !py-3 text-xs md:!px-8 md:!py-4 md:text-sm">
                <Play size={14} className="fill-current md:w-4 md:h-4" />
                Explore
              </MagneticButton>
            </motion.div>

            {/* Stats — tablet+ */}
            <motion.div
              className="hidden md:flex mt-8 lg:mt-14 flex-wrap gap-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
            >
              {stats.map((stat) => (
                <TiltCard key={stat.label} intensity={8} scale={1.03} className="flex-shrink-0">
                  <div className="glass rounded-2xl px-4 py-3 md:px-5 md:py-4 min-w-[110px] md:min-w-[130px]">
                    <p className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-semibold text-luxury-gold">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="text-[9px] md:text-[10px] text-luxury-cream tracking-widest uppercase mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </motion.div>
          </div>

          {/* Tablet: compact 3D stack */}
          <div className="hidden md:block lg:hidden relative h-[280px] md:order-2">
            <div className="absolute inset-0 scale-[0.85] origin-center" style={{ perspective: 1200 }}>
              {heroShowcase.map((card, i) => (
                <HeroShowcaseCard key={card.alt} card={card} index={i} />
              ))}
            </div>
          </div>

          {/* Desktop: full showcase */}
          <div className="hidden lg:block relative h-[560px] lg:order-2">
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
        </div>
      </motion.div>

      {/* Mobile image strip — below fixed hero panel */}
      <motion.div
        className="relative z-10 md:hidden px-4 pb-3 flex gap-2.5 overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        {heroShowcase.map((card) => (
          <div
            key={card.alt}
            className="snap-center shrink-0 w-[7.5rem] h-[5.5rem] rounded-lg overflow-hidden hero-card-3d border border-luxury-gold/20"
          >
            <img src={card.src} alt={card.alt} className="w-full h-full object-cover" />
          </div>
        ))}
      </motion.div>

      {/* Bottom marquee */}
      <div className="relative z-20 border-t border-luxury-border">
        <Marquee items={heroMarqueeItems} speed={40} direction="right" className="py-2 md:py-3 opacity-70" />
      </div>

      {/* Scroll indicator — desktop only */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 hidden lg:flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-luxury-cream">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-luxury-gold/60 to-transparent" />
      </motion.div>
    </section>
  );
}
