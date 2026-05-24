import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wand2 } from 'lucide-react';
import { stylistProfiles, sectionImages } from '../../data/siteData';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import LazyImage from '../ui/LazyImage';
import Button from '../ui/Button';

const concerns = ['Hair Color', 'Precision Cut', 'Bridal Look', 'Skincare', 'Spa Relaxation'];
const hairTypes = ['Straight', 'Wavy', 'Curly', 'Coily'];
const styles = ['Classic', 'Modern', 'Bold', 'Natural'];

export default function AIStylistRecommendation() {
  const [ref, inView] = useInView();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ concern: '', hairType: '', style: '' });
  const [result, setResult] = useState(null);

  const questions = [
    { key: 'concern', label: 'What are you looking for?', options: concerns },
    { key: 'hairType', label: 'Your hair type?', options: hairTypes },
    { key: 'style', label: 'Preferred style vibe?', options: styles },
  ];

  const handleSelect = (key, value) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    if (step < 2) {
      setStep(step + 1);
    } else {
      const index = Math.abs(value.length + next.concern.length) % stylistProfiles.length;
      setResult(stylistProfiles[index]);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({ concern: '', hairType: '', style: '' });
    setResult(null);
  };

  return (
    <section className="py-24 md:py-32 bg-luxury-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="AI Powered"
          title="Find Your Perfect Stylist"
          subtitle="Answer three quick questions and we'll match you with your ideal stylist."
        />

        <motion.div
          ref={ref}
          className="grid lg:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div className="hidden lg:block relative rounded-3xl overflow-hidden hero-card-3d min-h-[400px]">
            <LazyImage
              src={sectionImages.aiStylist}
              alt="Stylist consultation"
              className="absolute inset-0 h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-white/70 to-transparent" />
          </div>

          <div className="glass rounded-3xl p-8 md:p-10">
            {!result ? (
              <>
                <div className="flex items-center gap-2 text-luxury-gold mb-6">
                  <Wand2 size={18} />
                  <span className="text-xs tracking-widest uppercase">Step {step + 1} of 3</span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl text-luxury-white mb-6">
                  {questions[step].label}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {questions[step].options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(questions[step].key, opt)}
                      className="px-4 py-3 rounded-xl border border-luxury-border text-sm text-luxury-white hover:border-luxury-gold/50 hover:bg-luxury-gold/10 transition-all"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <Sparkles size={32} className="text-luxury-accent mx-auto mb-4" />
                <p className="text-xs text-luxury-gold tracking-widest uppercase mb-2">Your Match</p>
                <LazyImage
                  src={result.image}
                  alt={result.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-luxury-gold/30"
                  imgClassName="rounded-full"
                />
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-luxury-white">
                  {result.name}
                </h3>
                <p className="text-luxury-gold text-sm mt-1">{result.specialty}</p>
                <p className="text-luxury-cream text-sm mt-1">{result.experience} experience</p>
                <div className="flex flex-wrap gap-3 justify-center mt-6">
                  <Button href="#booking" variant="primary">
                    Book with {result.name.split(' ')[0]}
                  </Button>
                  <Button variant="outline" onClick={reset}>
                    Try Again
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
