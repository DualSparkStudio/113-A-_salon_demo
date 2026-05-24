import { motion } from 'framer-motion';
import { Play, Share2 } from 'lucide-react';
import { instagramReels } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';

export default function InstagramReels() {
  const [ref, inView] = useInView();

  return (
    <section className="py-24 md:py-32 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Social"
          title="Instagram Reels"
          subtitle="Behind the scenes, transformations, and daily inspiration from our studio."
        />

        <motion.div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          {instagramReels.map((reel, i) => (
            <motion.a
              key={reel.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <LazyImage src={reel.thumbnail} alt={`Reel ${reel.id}`} className="h-full" />
              <div className="absolute inset-0 bg-luxury-black/30 group-hover:bg-luxury-black/50 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-luxury-white/20 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={20} className="text-luxury-white ml-0.5" fill="white" />
                </div>
              </div>
              <span className="absolute bottom-3 left-3 text-xs text-luxury-white font-medium">
                {reel.views} views
              </span>
              <Share2
                size={16}
                className="absolute top-3 right-3 text-luxury-white/80"
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
