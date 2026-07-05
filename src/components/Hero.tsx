// src/components/Hero.tsx
import React, { useRef } from 'react';
import Papa from 'papaparse';
import { motion } from 'framer-motion';
import {
  FiUpload,
  FiEye,
  FiShield,
  FiCheckCircle,
  FiLock,
  FiDatabase,
  FiArrowRight,
} from 'react-icons/fi';

interface HeroProps {
  onDataUpload: (data: any[]) => void;
}

export const Hero: React.FC<HeroProps> = ({ onDataUpload }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        console.log('Parsed CSV data:', results.data);
        onDataUpload(results.data as any[]);
      },
      error: (error) => {
        console.error('CSV parsing error:', error);
      },
    });
  };

  const handleViewDemo = () => {
    const section = document.getElementById('dashboard');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#070b1d] via-[#08122a] to-[#03101d] text-white"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-10 lg:px-16">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.08)]">
            <FiShield className="text-cyan-300" />
            Privacy-first AI pipeline for organizations
          </div>

          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Protect Personal
            <span className="block bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
              Data in the AI Era
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            PrivacyShield AI helps organizations safely use AI by detecting,
            masking, and securing sensitive data before it reaches analytics or
            AI models.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={handleUploadClick}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-7 py-3.5 font-semibold text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              <FiUpload className="text-lg" />
              Upload Dataset
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={handleViewDemo}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 font-medium text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-white/10"
            >
              <FiEye />
              View Demo
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 text-cyan-300">
                <FiShield />
                <span className="text-sm font-semibold">AI-Ready Privacy</span>
              </div>
              <p className="text-sm text-slate-300">
                Sanitize sensitive fields before AI analysis begins.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 text-cyan-300">
                <FiEye />
                <span className="text-sm font-semibold">Automated Detection</span>
              </div>
              <p className="text-sm text-slate-300">
                Detect names, emails, phones, IDs, salaries and more.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 text-cyan-300">
                <FiDatabase />
                <span className="text-sm font-semibold">Privacy Score</span>
              </div>
              <p className="text-sm text-slate-300">
                Measure risk before and after sanitization.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-xl"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="rounded-[28px] border border-white/10 bg-[#0c152d]/85 p-6 shadow-[0_25px_80px_rgba(2,6,23,0.55)] backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  Privacy Dashboard
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  PrivacyShield Scan Summary
                </h3>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                AI Safe
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-[180px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-3xl border border-white/8 bg-white/5 p-5">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.18),_rgba(34,211,238,0.04)_60%,_transparent_75%)]">
                  <div className="absolute inset-3 rounded-full border-8 border-cyan-400/20" />
                  <div className="z-10 text-center">
                    <p className="text-4xl font-extrabold text-white">91</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cyan-200">
                      Privacy Score
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid w-full grid-cols-2 gap-3 text-center">
                  <div className="rounded-2xl bg-white/5 px-3 py-2">
                    <p className="text-xs text-slate-400">Before</p>
                    <p className="font-bold text-rose-300">38</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 px-3 py-2">
                    <p className="text-xs text-slate-400">After</p>
                    <p className="font-bold text-emerald-300">91</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Sensitive Fields
                    </p>
                    <p className="mt-2 text-2xl font-bold text-white">12</p>
                  </div>

                  <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Records
                    </p>
                    <p className="mt-2 text-2xl font-bold text-white">1,240</p>
                  </div>

                  <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Status
                    </p>
                    <p className="mt-2 flex items-center gap-2 font-semibold text-emerald-300">
                      <FiCheckCircle />
                      Protected
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/8 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="font-semibold text-white">Sanitized Preview</p>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <FiLock className="text-cyan-300" />
                      Masked & encrypted
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-white/8">
                    <div className="grid grid-cols-4 bg-white/6 px-3 py-2 text-xs font-semibold text-slate-300">
                      <span>User ID</span>
                      <span>Email</span>
                      <span>Phone</span>
                      <span>Salary</span>
                    </div>

                    <div className="grid grid-cols-4 px-3 py-3 text-sm text-slate-200">
                      <span>USR_001</span>
                      <span>gan***@gmail.com</span>
                      <span>98765XXXXX</span>
                      <span>40k–50k</span>
                    </div>

                    <div className="grid grid-cols-4 border-t border-white/8 px-3 py-3 text-sm text-slate-200">
                      <span>USR_002</span>
                      <span>sam***@mail.com</span>
                      <span>88991XXXXX</span>
                      <span>50k–60k</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                    Encrypted
                  </span>
                  <span className="rounded-full border border-purple-400/20 bg-purple-400/10 px-4 py-2 text-sm text-purple-200">
                    Anonymized
                  </span>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                    AI Safe Dataset
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};