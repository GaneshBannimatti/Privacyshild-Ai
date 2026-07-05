import React from 'react';
import { motion } from 'framer-motion';
import {
  FiUploadCloud,
  FiSearch,
  FiAlertTriangle,
  FiShield,
  FiDatabase,
  FiArrowRight,
} from 'react-icons/fi';

const workflowSteps = [
  {
    step: '01',
    title: 'Upload Dataset',
    desc: 'Import CSV or Excel files containing organizational data for privacy analysis.',
    icon: FiUploadCloud,
    accent: 'from-cyan-400/20 to-cyan-500/5',
    iconColor: 'text-cyan-300',
  },
  {
    step: '02',
    title: 'Detect Sensitive Fields',
    desc: 'Identify names, emails, phone numbers, salaries, IDs, and other personal attributes.',
    icon: FiSearch,
    accent: 'from-sky-400/20 to-sky-500/5',
    iconColor: 'text-sky-300',
  },
  {
    step: '03',
    title: 'Classify Risk',
    desc: 'Label each column as high, medium, or low risk based on privacy exposure.',
    icon: FiAlertTriangle,
    accent: 'from-amber-400/20 to-amber-500/5',
    iconColor: 'text-amber-300',
  },
  {
    step: '04',
    title: 'Mask & Anonymize',
    desc: 'Apply masking, tokenization, bucketing, or anonymization before AI processing.',
    icon: FiShield,
    accent: 'from-purple-400/20 to-purple-500/5',
    iconColor: 'text-purple-300',
  },
  {
    step: '05',
    title: 'Generate AI-Safe Dataset',
    desc: 'Deliver a sanitized dataset, privacy score, and recommendations for secure AI usage.',
    icon: FiDatabase,
    accent: 'from-emerald-400/20 to-emerald-500/5',
    iconColor: 'text-emerald-300',
  },
];

export const Workflow: React.FC = () => {
  return (
    <section
      id="workflow"
      className="relative overflow-hidden bg-gradient-to-br from-[#070b1d] via-[#08122a] to-[#03101d] py-24 text-white"
    >
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-cyan-500/8 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-purple-500/8 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* heading */}
        <motion.div
          className="mx-auto mb-14 max-w-3xl text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            Privacy pipeline
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            How PrivacyShield AI
            <span className="block bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
              Secures Data Step by Step
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            A privacy-first workflow that detects sensitive data, reduces risk,
            and prepares AI-safe datasets without exposing raw personal
            information to downstream AI systems.
          </p>
        </motion.div>

        {/* desktop workflow */}
        <div className="hidden xl:block">
          <div className="relative">
            {/* connector line */}
            <div className="absolute left-[8%] right-[8%] top-24 h-[2px] bg-gradient-to-r from-cyan-400/20 via-white/10 to-emerald-400/20" />

            <div className="grid grid-cols-5 gap-5">
              {workflowSteps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    className="relative"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <div className="rounded-[26px] border border-white/10 bg-[#0c152d]/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/20 hover:shadow-[0_24px_70px_rgba(34,211,238,0.08)]">
                      {/* step badge */}
                      <div className="mb-5 flex items-center justify-between">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-slate-300">
                          STEP {item.step}
                        </span>

                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${item.accent}`}
                        >
                          <Icon className={`text-2xl ${item.iconColor}`} />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        {item.desc}
                      </p>
                    </div>

                    {/* arrow between cards */}
                    {index < workflowSteps.length - 1 && (
                      <div className="pointer-events-none absolute -right-3 top-20 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0f1833] shadow-lg">
                        <FiArrowRight className="text-cyan-300" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* tablet / mobile workflow */}
        <div className="xl:hidden">
          <div className="relative mx-auto max-w-3xl">
            {/* vertical line */}
            <div className="absolute left-6 top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-400/20 via-white/10 to-emerald-400/20" />

            <div className="space-y-5">
              {workflowSteps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    className="relative pl-16"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    {/* timeline icon */}
                    <div
                      className={`absolute left-0 top-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${item.accent} shadow-lg`}
                    >
                      <Icon className={`text-xl ${item.iconColor}`} />
                    </div>

                    <div className="rounded-[24px] border border-white/10 bg-[#0c152d]/80 p-5 shadow-[0_18px_50px_rgba(2,6,23,0.4)] backdrop-blur-xl">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-slate-300">
                          STEP {item.step}
                        </span>
                        <h3 className="text-lg font-bold text-white">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-sm leading-7 text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* bottom summary strip */}
        <motion.div
          className="mt-14 rounded-[28px] border border-white/10 bg-[#0c152d]/75 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/8 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Input
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Raw organizational dataset
              </p>
              <p className="mt-2 text-sm text-slate-300">
                CSV or Excel data with employee, customer, student, or business
                records.
              </p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Privacy Engine
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Detection + sanitization pipeline
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Sensitive fields are classified and transformed before AI
                analytics begin.
              </p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Output
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                AI-safe dataset + privacy score
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Organizations get a safer dataset, better governance, and
                reduced privacy risk.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};