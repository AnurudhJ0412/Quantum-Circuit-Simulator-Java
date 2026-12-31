import React, { useState } from 'react';
import { Check, Copy, FileCode2, FolderTree, Terminal, FlaskConical } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { CLI_COMMANDS, JAVA_FILES, JavaFileInfo } from '../data/javaArchitecture';

export const ArchitecturePage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<JavaFileInfo>(JAVA_FILES[0]);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const coreFiles = JAVA_FILES.filter((f) => f.category === 'core');
  const testFiles = JAVA_FILES.filter((f) => f.category === 'test');

  const handleCopy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <PageTransition className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#8b5cf6] mb-3">
          <FolderTree className="w-3.5 h-3.5" />
          <span>AnurudhJ0412 / Quantum-Circuit-Simulator-Java</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
          Java 25 Architecture &amp; Code
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
          Explore the object-oriented Java 25 engine—immutable complex numbers, N-qubit state
          vectors, unitary gate matrices, and standalone test runners.
        </p>
      </div>

      {/* Interactive File Explorer + Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* File Tree */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-5 space-y-5">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#00f0ff] mb-2.5 flex items-center gap-2">
              <FileCode2 className="w-3.5 h-3.5" />
              Core Engine (src/)
            </h2>
            <div className="space-y-1">
              {coreFiles.map((file) => {
                const active = selectedFile.name === file.name;
                return (
                  <button
                    key={file.name}
                    type="button"
                    onClick={() => setSelectedFile(file)}
                    className={`w-full text-left px-3 py-2 rounded-xl font-mono text-xs sm:text-sm transition-all flex items-center justify-between ${
                      active
                        ? 'bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/40'
                        : 'text-slate-300 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span>{file.name}</span>
                    {active && <span className="text-[10px] uppercase">Selected</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#8b5cf6] mb-2.5 flex items-center gap-2">
              <FlaskConical className="w-3.5 h-3.5" />
              Test Runners (src/)
            </h2>
            <div className="space-y-1">
              {testFiles.map((file) => {
                const active = selectedFile.name === file.name;
                return (
                  <button
                    key={file.name}
                    type="button"
                    onClick={() => setSelectedFile(file)}
                    className={`w-full text-left px-3 py-2 rounded-xl font-mono text-xs sm:text-sm transition-all flex items-center justify-between ${
                      active
                        ? 'bg-[#8b5cf6]/20 text-violet-200 border border-[#8b5cf6]/45'
                        : 'text-slate-300 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span>{file.name}</span>
                    {active && <span className="text-[10px] uppercase">Selected</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Class Inspector */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-xl font-mono font-bold text-white">{selectedFile.name}</h2>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                  selectedFile.category === 'core'
                    ? 'bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30'
                    : 'bg-[#8b5cf6]/15 text-violet-300 border-[#8b5cf6]/35'
                }`}
              >
                {selectedFile.category === 'core' ? 'Core Engine' : 'Test Runner'}
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-4">{selectedFile.role}</p>

            <ul className="space-y-1.5 mb-5">
              {selectedFile.highlights.map((h) => (
                <li key={h} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-[#00f0ff] mt-0.5">▹</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#05070f]/90 border border-white/10 p-4 overflow-x-auto">
            <div className="text-[11px] font-mono text-slate-400 mb-2">
              // Conceptual Java 25 signature
            </div>
            <pre className="text-xs font-mono text-cyan-100 leading-relaxed">
              <code>{selectedFile.snippet}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* How to Run Locally (Java 25) */}
      <section className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <Terminal className="w-5 h-5 text-[#00f0ff]" />
          <h2 className="text-lg sm:text-xl font-semibold text-white">
            How to Run Locally (Java 25)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CLI_COMMANDS.map((item) => {
            const isCopied = copiedCmd === item.command;
            return (
              <div
                key={item.command}
                className="rounded-xl bg-[#05070f]/80 border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400 mb-0.5">{item.label}</div>
                  <code className="text-xs sm:text-sm font-mono text-[#00f0ff] break-all">
                    {item.command}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(item.command)}
                  aria-label={`Copy ${item.command}`}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors shrink-0"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
};
