import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { branches } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';

export default function BranchesMap() {
  const [ref, inView] = useInView();

  return (
    <section className="py-24 md:py-32 bg-luxury-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Locations"
          title="Our Branches"
          subtitle="Visit us at our beautifully designed studios across the United States."
        />

        <motion.div
          ref={ref}
          className="grid lg:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-4">
            {branches.map((branch, i) => (
              <motion.div
                key={branch.name}
                className="glass rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex flex-col sm:flex-row">
                  <LazyImage
                    src={branch.image}
                    alt={branch.name}
                    className="sm:w-36 h-32 sm:h-auto shrink-0"
                  />
                  <div className="p-6 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-luxury-gold/15 flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-luxury-gold" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg text-luxury-white">
                        {branch.name}
                      </h3>
                      <p className="text-sm text-luxury-cream mt-1">{branch.address}</p>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(branch.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-3 text-xs text-luxury-gold hover:text-luxury-accent transition-colors"
                      >
                        <Navigation size={12} />
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass rounded-2xl overflow-hidden h-80 lg:h-auto min-h-[320px] relative">
            <LazyImage
              src={branches[0].image}
              alt="Salon location"
              className="absolute inset-0 h-full opacity-30"
            />
            <iframe
              title="Lumière Salon locations map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-118.5%2C34.0%2C-73.9%2C40.8&layer=mapnik&marker=34.0676%2C-118.4004"
              className="absolute inset-0 w-full h-full border-0 opacity-90"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
