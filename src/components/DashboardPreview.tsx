import React from 'react';
import { motion } from 'framer-motion';
import {
  FiUploadCloud,
  FiShield,
  FiCheckCircle,
  FiLock,
  FiAlertTriangle,
  FiDatabase,
} from 'react-icons/fi';

interface DashboardPreviewProps {
  uploadedData: any[];
}

const recommendations = [
  'Mask direct identifiers before AI processing',
  'Restrict salary field access to HR roles only',
  'Replace exact addresses with city or region',
  'Encrypt financial columns at rest and in transit',
];

const sensitiveColumnConfig: Record<
  string,
  { risk: 'High' | 'Medium' | 'Low'; action: string }
> = {
  name: { risk: 'High', action: 'Anonymize' },
  email: { risk: 'High', action: 'Mask' },
  phone: { risk: 'High', action: 'Mask' },
  aadhaar: { risk: 'High', action: 'Mask' },
  pan: { risk: 'High', action: 'Mask' },
  address: { risk: 'Medium', action: 'Generalize' },
  salary: { risk: 'Medium', action: 'Bucket' },
  age: { risk: 'Low', action: 'Keep' },
};

const demoRows = [
  {
    Employee_ID: 'EMP001',
    Name: 'Ganesh Bannimatti',
    Email: 'ganesh.b@example.com',
    Phone: '9876543210',
    Aadhaar: '123412341234',
    PAN: 'ABCDE1234F',
    Address: 'Laxmeshwar Karnataka',
    Age: '21',
    Department: 'Engineering',
    Salary: '45000',
  },
  {
    Employee_ID: 'EMP002',
    Name: 'Kiran Lakkannavar',
    Email: 'kiran.lakkannavar@example.com',
    Phone: '8899112233',
    Aadhaar: '234523452345',
    PAN: 'FGHIJ5678K',
    Address: 'Hubli Karnataka',
    Age: '24',
    Department: 'HR',
    Salary: '52000',
  },
];

function maskEmail(email?: string) {
  if (!email) return '-';
  const [name, domain] = email.split('@');
  if (!domain) return email;
  return `${name.slice(0, 3)}***@${domain}`;
}

function maskPhone(phone?: string) {
  if (!phone) return '-';
  return phone.length >= 5 ? `${phone.slice(0, 5)}XXXXX` : 'XXXXX';
}

function bucketSalary(salary?: string | number) {
  const value = Number(salary);
  if (isNaN(value)) return '-';
  if (value < 50000) return '40k–50k';
  if (value < 60000) return '50k–60k';
  if (value < 70000) return '60k–70k';
  return '70k+';
}

function anonymizeName(index: number) {
  return `USR_${String(index + 1).padStart(3, '0')}`;
}

function buildSensitiveFields(columns: string[]) {
  return columns
    .map((col) => {
      const key = col.toLowerCase().trim();
      if (sensitiveColumnConfig[key]) {
        return {
          field: col,
          risk: sensitiveColumnConfig[key].risk,
          action: sensitiveColumnConfig[key].action,
        };
      }
      return null;
    })
    .filter(Boolean) as { field: string; risk: 'High' | 'Medium' | 'Low'; action: string }[];
}

export const DashboardPreview: React.FC<DashboardPreviewProps> = ({
  uploadedData,
}) => {
  const rows = uploadedData && uploadedData.length > 0 ? uploadedData : demoRows;
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
  const sensitiveFields = buildSensitiveFields(columns);

  const totalRows = rows.length;
  const totalColumns = columns.length;
  const sensitiveCount = sensitiveFields.length;
  const riskLevel = sensitiveCount >= 5 ? 'High' : sensitiveCount >= 3 ? 'Medium' : 'Low';

  const previewRows = rows.slice(0, 2);

  const sanitizedRows = previewRows.map((row, index) => ({
    User_ID: anonymizeName(index),
    Email: maskEmail(row.Email || row.email),
    Phone: maskPhone(row.Phone || row.phone),
    Salary: bucketSalary(row.Salary || row.salary),
  }));

  return (
    <section
      id="dashboard"
      className="relative overflow-hidden bg-gradient-to-br from-[#070b1d] via-[#08122a] to-[#03101d] py-24 text-white"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-cyan-500/8 blur-3xl" />
        <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-emerald-500/8 blur-3xl" />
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
            Live product demo
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            PrivacyShield AI
            <span className="block bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
              Dashboard Preview
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Upload a dataset to see how PrivacyShield AI identifies sensitive
            fields and prepares an AI-safe version of your data.
          </p>
        </motion.div>

        <div className="grid gap-6 xl:grid-cols-12">
          {/* upload card */}
          <motion.div
            className="xl:col-span-4 rounded-[28px] border border-white/10 bg-[#0c152d]/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Upload
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  Dataset Intake
                </h3>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                <FiUploadCloud className="text-2xl text-cyan-300" />
              </div>
            </div>

            <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">
                <FiUploadCloud className="text-3xl text-cyan-300" />
              </div>
              <p className="text-lg font-semibold text-white">
                {uploadedData.length > 0 ? 'Dataset Uploaded Successfully' : 'Drag & drop CSV / Excel file'}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                {uploadedData.length > 0
                  ? `${totalRows} records loaded and ready for privacy analysis`
                  : 'Upload employee, customer, healthcare, or analytics datasets for privacy scanning.'}
              </p>

              <button className="mt-6 rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300">
                {uploadedData.length > 0 ? 'Dataset Loaded' : 'Upload Sample Dataset'}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Supported
                </p>
                <p className="mt-2 font-semibold text-white">CSV, XLSX</p>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Status
                </p>
                <p className="mt-2 flex items-center gap-2 font-semibold text-emerald-300">
                  <FiCheckCircle />
                  {uploadedData.length > 0 ? 'Scanned' : 'Ready to scan'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* summary + privacy score */}
          <motion.div
            className="xl:col-span-8 grid gap-6 md:grid-cols-2"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            {/* dataset summary */}
            <div className="rounded-[28px] border border-white/10 bg-[#0c152d]/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                    Scan Summary
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Dataset Overview
                  </h3>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <FiDatabase className="text-2xl text-cyan-300" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Total Rows
                  </p>
                  <p className="mt-2 text-2xl font-bold text-white">{totalRows}</p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Total Columns
                  </p>
                  <p className="mt-2 text-2xl font-bold text-white">{totalColumns}</p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Sensitive Fields
                  </p>
                  <p className="mt-2 text-2xl font-bold text-amber-300">{sensitiveCount}</p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Risk Level
                  </p>
                  <p className="mt-2 flex items-center gap-2 font-semibold text-rose-300">
                    <FiAlertTriangle />
                    {riskLevel}
                  </p>
                </div>
              </div>
            </div>

            {/* privacy score */}
            <div className="rounded-[28px] border border-white/10 bg-[#0c152d]/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                    Privacy Score
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Risk Reduction
                  </h3>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                  <FiShield className="text-2xl text-cyan-300" />
                </div>
              </div>

              <div className="flex flex-col items-center rounded-3xl border border-white/8 bg-white/5 p-6">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.18),_rgba(34,211,238,0.04)_60%,_transparent_75%)]">
                  <div className="absolute inset-3 rounded-full border-[10px] border-cyan-400/20" />
                  <div className="z-10 text-center">
                    <p className="text-5xl font-extrabold text-white">91</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cyan-200">
                      Secure
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid w-full grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/5 px-4 py-3 text-center">
                    <p className="text-xs text-slate-400">Before</p>
                    <p className="mt-1 text-xl font-bold text-rose-300">38</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 px-4 py-3 text-center">
                    <p className="text-xs text-slate-400">After</p>
                    <p className="mt-1 text-xl font-bold text-emerald-300">91</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* sensitive fields table */}
          <motion.div
            className="xl:col-span-7 rounded-[28px] border border-white/10 bg-[#0c152d]/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Sensitive Columns
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  Risk Classification Table
                </h3>
              </div>
              <div className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">
                {sensitiveCount} detected
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/8">
              <div className="grid grid-cols-3 bg-white/6 px-4 py-3 text-sm font-semibold text-slate-300">
                <span>Field</span>
                <span>Risk</span>
                <span>Action</span>
              </div>

              {sensitiveFields.map((item, idx) => (
                <div
                  key={item.field}
                  className={`grid grid-cols-3 px-4 py-4 text-sm ${
                    idx !== sensitiveFields.length - 1 ? 'border-b border-white/8' : ''
                  }`}
                >
                  <span className="font-medium text-white">{item.field}</span>

                  <span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.risk === 'High'
                          ? 'border border-rose-400/20 bg-rose-400/10 text-rose-300'
                          : item.risk === 'Medium'
                          ? 'border border-amber-400/20 bg-amber-400/10 text-amber-300'
                          : 'border border-emerald-400/20 bg-emerald-400/10 text-emerald-300'
                      }`}
                    >
                      {item.risk}
                    </span>
                  </span>

                  <span className="text-slate-300">{item.action}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* recommendations */}
          <motion.div
            className="xl:col-span-5 rounded-[28px] border border-white/10 bg-[#0c152d]/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Recommendations
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  Privacy Actions
                </h3>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
                <FiLock className="text-2xl text-emerald-300" />
              </div>
            </div>

            <div className="space-y-4">
              {recommendations.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl border border-white/8 bg-white/5 p-4"
                >
                  <div className="mt-0.5 text-emerald-300">
                    <FiCheckCircle />
                  </div>
                  <p className="text-sm leading-7 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* before/after preview */}
          <motion.div
            className="xl:col-span-12 rounded-[28px] border border-white/10 bg-[#0c152d]/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Sanitized Preview
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  Before vs After Privacy Protection
                </h3>
              </div>

              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                AI-safe output
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* before */}
              <div className="rounded-3xl border border-rose-400/15 bg-rose-400/5 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-lg font-semibold text-white">Before Sanitization</h4>
                  <span className="rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-1 text-xs font-medium text-rose-300">
                    Raw Data
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/8">
                  <div className="grid grid-cols-4 bg-white/6 px-3 py-2 text-xs font-semibold text-slate-300">
                    <span>Name</span>
                    <span>Email</span>
                    <span>Phone</span>
                    <span>Salary</span>
                  </div>

                  {previewRows.map((row, idx) => (
                    <div
                      key={idx}
                      className={`grid grid-cols-4 px-3 py-3 text-sm text-slate-200 ${
                        idx !== previewRows.length - 1 ? 'border-b border-white/8' : ''
                      }`}
                    >
                      <span>{row.Name || row.name || '-'}</span>
                      <span>{row.Email || row.email || '-'}</span>
                      <span>{row.Phone || row.phone || '-'}</span>
                      <span>{row.Salary || row.salary || '-'}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* after */}
              <div className="rounded-3xl border border-emerald-400/15 bg-emerald-400/5 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-lg font-semibold text-white">After Sanitization</h4>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    Protected Data
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/8">
                  <div className="grid grid-cols-4 bg-white/6 px-3 py-2 text-xs font-semibold text-slate-300">
                    <span>User ID</span>
                    <span>Email</span>
                    <span>Phone</span>
                    <span>Salary</span>
                  </div>

                  {sanitizedRows.map((row, idx) => (
                    <div
                      key={idx}
                      className={`grid grid-cols-4 px-3 py-3 text-sm text-slate-200 ${
                        idx !== sanitizedRows.length - 1 ? 'border-b border-white/8' : ''
                      }`}
                    >
                      <span>{row.User_ID}</span>
                      <span>{row.Email}</span>
                      <span>{row.Phone}</span>
                      <span>{row.Salary}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};