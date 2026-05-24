import { motion } from 'framer-motion';
import { Check, Crown } from 'lucide-react';
import { membershipPlans } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import LazyImage from '../ui/LazyImage';

export default function MembershipPlans() {
  const [ref, inView] = useInView();

  return (
    <section className="py-24 md:py-32 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Membership"
          title="Membership Plans"
          subtitle="Elevate your routine with privileged access, exclusive discounts, and VIP experiences."
        />

        <motion.div
          ref={ref}
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {membershipPlans.map((plan) => (
            <motion.div
              key={plan.name}
              className={`relative rounded-2xl overflow-hidden ${
                plan.popular
                  ? 'ring-2 ring-luxury-gold/40 shadow-xl shadow-luxury-gold/10'
                  : 'glass'
              }`}
              whileHover={{ y: -6 }}
            >
              <div className="relative h-44">
                <LazyImage src={plan.image} alt={plan.name} className="h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-luxury-dark/40 to-transparent" />
                {plan.popular && (
                  <span className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-luxury-gold text-white text-xs font-semibold">
                    <Crown size={12} />
                    Popular
                  </span>
                )}
              </div>
              <div className="p-8">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-luxury-white">
                  {plan.name}
                </h3>
                <p className="mt-4">
                  <span className="text-4xl font-semibold text-luxury-gold">${plan.price}</span>
                  <span className="text-luxury-cream text-sm">/{plan.period}</span>
                </p>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-luxury-cream">
                      <Check size={14} className="text-luxury-accent shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  href="#booking"
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full mt-8"
                >
                  Join {plan.name}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
