import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';

const SERVICE_OPTIONS = ['Brand', 'Digital', 'Campaign', 'Other'];

export default function ServicePills() {
  const [services, setServices] = useState<string[]>([]);

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service],
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-medium tracking-tight mb-2">What sort of service?</h2>
      <p className="opacity-85 text-[#738273] mb-8">Select all that apply</p>

      <div className="flex flex-wrap gap-3">
        {SERVICE_OPTIONS.map((service) => {
          const active = services.includes(service);
          return (
            <motion.button
              key={service}
              type="button"
              onClick={() => toggleService(service)}
              whileTap={{ scale: 0.97 }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transform transition-colors ${
                active
                  ? 'bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5'
                  : 'bg-white text-[#1C2E1E] border border-[#F1F3F1] hover:bg-[#F1F3F1]/55'
              }`}
            >
              <AnimatePresence>
                {active && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="inline-flex items-center justify-center"
                  >
                    <Check className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
              {service}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden">
        <AnimatePresence mode="wait">
          {services.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="italic text-xs"
            >
              Please click to select services above.
            </motion.p>
          ) : (
            <motion.div
              key="active"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-[#FAFBF9] border border-[#F1F3F1] rounded-2xl px-5 py-4 flex items-center justify-between gap-4"
            >
              <span className="text-sm text-[#1C2E1E]">
                Ready to inquire about: {services.join(', ')}
              </span>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-[#4D6D47] uppercase text-xs font-medium whitespace-nowrap hover:opacity-70 transition-opacity"
              >
                Let&apos;s Go
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
