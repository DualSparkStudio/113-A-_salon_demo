import { motion } from 'framer-motion';
import { Share2, ZoomIn } from 'lucide-react';
import { galleryImages } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';
import TiltCard from '../ui/TiltCard';

export default function Gallery() {
  const [ref, inView] = useInView();

  return (
    <section id="gallery" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.05),transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <SectionHeading
          label="Portfolio"
          title="Our Gallery"
          subtitle="A glimpse into the artistry and elegance that defines every Lumière experience."
        />

        <motion.div
          ref={ref}
          className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.alt + i}
              className={`break-inside-avoid ${img.tall ? 'mb-4' : ''}`}
              initial={{ opacity: 0, y: 40, rotateX: -8 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard intensity={10} scale={1.04} className="rounded-xl">
                <div className="group relative rounded-xl overflow-hidden cursor-pointer">
                  <LazyImage
                    src={img.src}
                    alt={img.alt}
                    className={img.tall ? 'h-72 md:h-96' : 'h-48 md:h-56'}
                    imgClassName="group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/65 transition-all duration-500 flex flex-col items-center justify-center gap-2">
                    <ZoomIn
                      size={28}
                      className="text-luxury-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500"
                    />
                    <span className="text-xs tracking-widest uppercase text-luxury-gold opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                      View
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-lg glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Share2 size={14} className="text-luxury-gold" />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 text-luxury-gold hover:text-luxury-cream transition-colors text-sm tracking-wide"
          >
            <Share2 size={18} />
            Follow @lumieresalon
          </a>
        </motion.div>
      </div>
    </section>
  );
}
