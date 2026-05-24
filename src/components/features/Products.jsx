import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { products } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';

export default function Products() {
  const [ref, inView] = useInView();

  return (
    <section className="py-24 md:py-32 bg-luxury-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Boutique"
          title="Luxury Products"
          subtitle="Take the Lumière experience home with our curated collection of premium beauty products."
        />

        <motion.div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          {products.map((product, i) => (
            <motion.article
              key={product.name}
              className="group glass rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <LazyImage
                src={product.image}
                alt={product.name}
                className="h-48"
                imgClassName="group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-5">
                <span className="text-xs text-luxury-gold tracking-wide uppercase">
                  {product.category}
                </span>
                <h3 className="mt-1 text-sm font-medium text-luxury-white">{product.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-luxury-gold font-semibold">${product.price}</span>
                  <button
                    type="button"
                    className="w-9 h-9 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-colors"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
