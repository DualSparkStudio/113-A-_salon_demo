import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle } from 'lucide-react';
import { services, sectionImages } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import LazyImage from '../ui/LazyImage';

const inputClass =
  'w-full px-5 py-3.5 rounded-xl bg-luxury-muted/50 border border-luxury-border text-luxury-white placeholder:text-luxury-cream/50 text-sm focus:outline-none focus:border-luxury-gold/50 focus:ring-2 focus:ring-luxury-gold/15 transition-all duration-300';

export default function Booking() {
  const [ref, inView] = useInView();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', phone: '', service: '', date: '', time: '', message: '' });
  };

  return (
    <section id="booking" className="py-24 md:py-32 bg-section-alt relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(143,168,155,0.12),transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <SectionHeading
          label="Reservations"
          title="Book Your Experience"
          subtitle="Reserve your appointment and let our team create something beautiful for you."
        />

        <motion.div
          ref={ref}
          className="grid lg:grid-cols-2 gap-10 items-stretch max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="hidden lg:block relative rounded-3xl overflow-hidden hero-card-3d min-h-[480px]">
            <LazyImage
              src={sectionImages.booking}
              alt="Salon booking experience"
              className="absolute inset-0 h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-white/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-[family-name:var(--font-display)] text-2xl text-luxury-white">
                Your moment of calm awaits
              </p>
              <p className="text-sm text-luxury-cream mt-2">
                Same-day consultations available · Open 7 days
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <motion.div
                className="glass rounded-3xl p-12 text-center h-full flex flex-col justify-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <CheckCircle size={48} className="text-luxury-accent mx-auto mb-4" />
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-luxury-white mb-2">
                  Appointment Requested
                </h3>
                <p className="text-luxury-cream">
                  Thank you! We will confirm your booking within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 md:p-10 space-y-5 h-full">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs text-luxury-cream mb-2 tracking-wide uppercase">
                      Full Name
                    </label>
                    <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} className={inputClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs text-luxury-cream mb-2 tracking-wide uppercase">
                      Phone
                    </label>
                    <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} className={inputClass} placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-5">
                  <div className="md:col-span-1">
                    <label htmlFor="service" className="block text-xs text-luxury-cream mb-2 tracking-wide uppercase">
                      Service
                    </label>
                    <select id="service" name="service" required value={form.service} onChange={handleChange} className={`${inputClass} appearance-none cursor-pointer`}>
                      <option value="" disabled>Select service</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-xs text-luxury-cream mb-2 tracking-wide uppercase">Date</label>
                    <input id="date" name="date" type="date" required value={form.date} onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-xs text-luxury-cream mb-2 tracking-wide uppercase">Time</label>
                    <input id="time" name="time" type="time" required value={form.time} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs text-luxury-cream mb-2 tracking-wide uppercase">Message</label>
                  <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Special requests..." />
                </div>
                <Button type="submit" variant="primary" className="w-full">
                  <Calendar size={18} />
                  Confirm Booking
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
