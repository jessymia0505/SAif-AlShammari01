import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, ExternalLink, Activity, Zap, Sparkles, ShieldCheck } from 'lucide-react';
import { HubItem } from '../types';

interface HomeProps {
  items: HubItem[];
  onSelectItem: (id: string, step: 'problem-detail' | 'solution-detail') => void;
}

export function HomePage({ items, onSelectItem }: HomeProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto px-6"
    >
      <div className="py-20 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-[10px] font-bold uppercase tracking-widest mb-6"
        >
          Verse Ecosystem Inspired
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-display font-black mb-8 leading-[0.9] uppercase tracking-tighter text-white">
          Real Problems. <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-neon">Smart Fixes.</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Welcome to RealFix Hub. Discovery the tools and strategies that solve real-life friction with Web3 efficiency.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 pb-20">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 group flex flex-col h-full"
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {item.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            
            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-brand transition-colors">
              {item.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
              {item.shortDesc}
            </p>

            <div className="space-y-4 pt-6 border-t border-white/5">
              <button 
                onClick={() => onSelectItem(item.id, 'problem-detail')}
                className="w-full text-left flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
                id={`view-problem-${item.id}`}
              >
                View Problem <Activity size={14} />
              </button>
              <button 
                onClick={() => onSelectItem(item.id, 'solution-detail')}
                className="w-full text-left flex items-center justify-between text-xs font-bold uppercase tracking-widest text-brand hover:text-brand-neon transition-colors"
                id={`view-solution-${item.id}`}
              >
                View Solution <Zap size={14} />
              </button>
              <a 
                href={item.externalLink}
                target="_blank"
                rel="noreferrer"
                className="w-full text-left flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-brand transition-colors"
              >
                Open Link <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

interface DetailProps {
  item: HubItem;
  onBack: () => void;
  onNext?: () => void;
}

export function ProblemPage({ item, onBack, onNext }: DetailProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="max-w-4xl mx-auto py-10 px-6"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 mb-8 hover:text-white transition-colors uppercase text-[10px] font-bold tracking-widest">
        <ArrowLeft size={16} /> Back to Hub
      </button>

      <div className="glass-card p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 text-brand">
          <Activity size={120} />
        </div>
        
        <span className="tag mb-4 inline-block neon-border px-3">Impact Analysis</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 uppercase tracking-tighter">
          {item.title}
        </h2>

        <div className="space-y-12">
          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-4">The core friction</h3>
            <p className="text-xl leading-relaxed text-slate-200">
              {item.problemFull}
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-xl border-l-4 border-brand-neon">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-neon mb-4">Daily Impact</h3>
            <p className="text-lg text-slate-300 leading-relaxed italic">
              "{item.impact}"
            </p>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 italic">Why this still persists</h3>
            <p className="text-slate-400 leading-relaxed">
              Tradition and lack of specialized tools have kept this problem in the background. Most existing solutions either over-complicate or under-deliver, leaving users in a cycle of frustration.
            </p>
          </section>
        </div>

        <div className="mt-12 flex justify-between items-center pt-10 border-t border-white/5">
          <a href={item.sourceLink} target="_blank" rel="noreferrer" className="text-xs font-bold text-slate-600 hover:text-brand flex items-center gap-2 underline underline-offset-4">
            Analysis Source <ExternalLink size={12} />
          </a>
          <button onClick={onNext} className="btn-neon flex items-center gap-2">
            Discovery Solution <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function SolutionPage({ item, onBack }: DetailProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="max-w-4xl mx-auto py-10 px-6"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 mb-8 hover:text-white transition-colors uppercase text-[10px] font-bold tracking-widest">
        <ArrowLeft size={16} /> Back to Hub
      </button>

      <div className="glass-card p-10 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-brand-neon opacity-20">
          <Zap size={64} />
        </div>

        <span className="tag mb-4 inline-block bg-brand/20 text-brand border-brand/30 px-3">The Smart Fix</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-10 uppercase tracking-tighter">
          {item.solutionIdea}
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-10">
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-6 flex items-center gap-2">
                <Sparkles size={14} /> How it works
              </h3>
              <ul className="space-y-4">
                {item.howItWorks.map((step, i) => (
                  <li key={i} className="flex items-start gap-4 text-slate-300">
                    <span className="w-6 h-6 rounded bg-brand/10 border border-brand/20 flex items-center justify-center text-[10px] font-bold text-brand shrink-0">0{i+1}</span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-neon mb-6 flex items-center gap-2">
                <Zap size={14} /> Key Features
              </h3>
              <div className="flex flex-wrap gap-3">
                {item.keyFeatures.map((f, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-400 font-medium">
                    {f}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-10">
            <section className="bg-brand-deep/20 p-8 rounded-2xl border border-brand/10">
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-6 flex items-center gap-2">
                <ShieldCheck size={14} /> Web3 Advantage
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                By leveraging the Verse Ecosystem, this solution ensures data privacy, sovereign identity, and decentralized access that traditional tools simply cannot provide.
              </p>
              <div className="space-y-4">
                {item.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-3 text-brand text-xs font-bold">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-pulse" />
                    {b}
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-6">
              <a 
                href={item.demoLink}
                target="_blank"
                rel="noreferrer"
                className="btn-neon w-full inline-block text-center"
              >
                Launch App Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
