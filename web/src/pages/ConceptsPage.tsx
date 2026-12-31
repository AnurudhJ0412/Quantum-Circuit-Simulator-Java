import React from 'react';
import { BookOpen, Compass, GitBranch, Layers } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { CONCEPTS_DATA, ROADMAP_ITEMS } from '../data/javaArchitecture';

export const ConceptsPage: React.FC = () => {
  return (
    <PageTransition className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#00f0ff] mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Quantum Foundations & Roadmap</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
          Quantum Concepts &amp; Roadmap
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
          How linear algebra and complex amplitudes in the Java 25 engine translate into
          superposition, unitary gates, Born-rule collapse, and Bell-state entanglement.
        </p>
      </div>

      {/* Concepts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {CONCEPTS_DATA.map((concept) => {
          const isCyan = concept.accent === 'cyan';
          return (
            <article
              key={concept.title}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h2 className="text-lg font-semibold text-white">{concept.title}</h2>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono shrink-0 border ${
                      isCyan
                        ? 'bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30'
                        : 'bg-[#8b5cf6]/15 text-violet-300 border-[#8b5cf6]/35'
                    }`}
                  >
                    {concept.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{concept.summary}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-400">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>Mirrors: {concept.javaLink}</span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Current Limitations & Future Roadmap */}
      <section className="glass-panel rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-5">
          <Compass className="w-5 h-5 text-[#8b5cf6]" />
          <h2 className="text-xl font-semibold text-white">
            Current Limitations &amp; Future Roadmap
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ROADMAP_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-[#05070f]/75 border border-white/10 p-4 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <GitBranch className="w-3.5 h-3.5 text-[#00f0ff] shrink-0" />
                  {item.title}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-mono shrink-0 ${
                    item.status === 'In Progress'
                      ? 'bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/30'
                      : item.status === 'Planned'
                        ? 'bg-[#8b5cf6]/15 text-violet-300 border border-[#8b5cf6]/30'
                        : 'bg-white/5 text-slate-400 border border-white/10'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
};
