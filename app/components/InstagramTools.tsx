
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TOOLS } from '@/data/content';

export const InstagramTools = () => {
  return (
    <section data-testid="instagram-tools" className="relative py-16 sm:py-20 lg:py-28 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-fuchsia-400 mb-3">Instagram tools</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Premium <span className="text-gradient-neon">creator utilities</span>
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            From the Instagram Bio Generator to font, hashtag and QR tools — built for fast scrolling Gen-Z creators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TOOLS.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <Link
                  href={t.href}
                  data-testid={`tool-card-${i}`}
                  className="group relative block rounded-2xl bg-[#121212] border border-white/10 p-6 hover:border-fuchsia-500/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300 overflow-hidden"
                >
                  <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${t.accent} opacity-30 blur-2xl group-hover:opacity-60 transition-opacity`} aria-hidden="true" />
                  <div className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${t.accent} flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.4)]`}>
                    <Icon className="w-5 h-5 text-white" strokeWidth={2.25} />
                  </div>
                  <h3 className="relative mt-5 font-display font-semibold text-lg">{t.title}</h3>
                  <p className="relative mt-1.5 text-sm text-zinc-400 leading-relaxed">{t.desc}</p>
                  <div className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 group-hover:text-white">
                    Try it <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InstagramTools;
