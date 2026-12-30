import { motion } from 'motion/react';
import { Compass } from 'lucide-react';

export function LoadingAnimation() {
  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_#246579_0%,_#123d50_48%,_#0b2939_100%)] px-5"
      role="status"
      aria-live="polite"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#f5d18a_1px,transparent_1px)] [background-size:28px_28px]" />
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative w-full max-w-sm rounded-3xl border-4 border-amber-700/70 bg-[#faf6f1] px-8 py-9 text-center shadow-[0_18px_50px_rgba(4,20,29,0.4)]"
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-100 text-amber-800 shadow-inner"
        >
          <Compass className="h-11 w-11" strokeWidth={1.8} />
        </motion.div>
        <p className="font-[Coiny] text-xl text-[#5e2100] sm:text-2xl">
          Loading your adventure...
        </p>
        <p className="mt-2 font-[Nunito] text-sm font-semibold tracking-wide text-amber-800/75">
          FIELA
        </p>
        <div aria-hidden="true" className="mt-5 flex justify-center gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="h-2.5 w-2.5 rounded-full bg-amber-600"
              animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.15, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
