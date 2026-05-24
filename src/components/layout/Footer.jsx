import { motion } from 'framer-motion';
import { Share2, Globe, AtSign, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { navLinks } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';

const socials = [
  { icon: Share2, href: '#', label: 'Instagram' },
  { icon: Globe, href: '#', label: 'Facebook' },
  { icon: AtSign, href: '#', label: 'Twitter' },
];

export default function Footer() {
  const [ref, inView] = useInView();

  return (
    <footer id="contact" className="bg-luxury-dark border-t border-luxury-border pt-20 pb-8">
      <motion.div
        ref={ref}
        className="max-w-7xl mx-auto px-6 lg:px-8"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div>
            <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-luxury-white">
              Lumi<span className="text-luxury-gold">ère</span>
            </span>
            <p className="mt-4 text-luxury-cream text-sm leading-relaxed max-w-xs">
              Modern beauty with a calm, curated touch. Experience thoughtful services in our light-filled studios.
            </p>
            <div className="flex gap-4 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-luxury-cream/70 hover:text-luxury-gold hover:border-luxury-gold/30 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-luxury-gold text-sm font-semibold tracking-widest uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-luxury-cream/60 hover:text-luxury-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-gold text-sm font-semibold tracking-widest uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-luxury-cream/60">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-luxury-gold mt-0.5 shrink-0" />
                9600 Wilshire Blvd, Beverly Hills, CA 90212
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-luxury-gold shrink-0" />
                +1 (310) 555-0199
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-luxury-gold shrink-0" />
                hello@lumieresalon.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-gold text-sm font-semibold tracking-widest uppercase mb-6">
              Opening Hours
            </h4>
            <ul className="space-y-3 text-sm text-luxury-cream/60">
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-luxury-gold shrink-0" />
                Mon – Fri: 9:00 AM – 8:00 PM
              </li>
              <li className="pl-7">Saturday: 10:00 AM – 6:00 PM</li>
              <li className="pl-7">Sunday: 11:00 AM – 5:00 PM</li>
            </ul>

            <form className="mt-8" onSubmit={(e) => e.preventDefault()}>
              <p className="text-sm text-luxury-cream/80 mb-3">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  aria-label="Email for newsletter"
                  className="flex-1 px-4 py-2.5 rounded-full bg-luxury-muted/50 border border-luxury-border text-sm text-luxury-white placeholder:text-luxury-cream focus:outline-none focus:border-luxury-gold/50 focus:ring-1 focus:ring-luxury-gold/20"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-luxury-gold text-white text-sm font-medium hover:bg-[#b8757b] transition-colors"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-luxury-gold/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-luxury-cream/40">
          <p>&copy; {new Date().getFullYear()} Lumière Salon. All rights reserved.</p>
          <p>Crafted with elegance & precision</p>
        </div>
      </motion.div>
    </footer>
  );
}
