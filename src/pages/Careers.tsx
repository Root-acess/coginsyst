import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { jobs } from '../lib/data';
import { useTheme } from '../context/ThemeContext';
import type { Job } from '../lib/types';

export default function Careers() {
  const { theme } = useTheme();
  const [dept, setDept] = useState('All');
  const [type, setType] = useState('All');
  const [query, setQuery] = useState('');

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(jobs.map((j) => j.department)))],
    []
  );

  const types = useMemo(
    () => ['All', ...Array.from(new Set(jobs.map((j) => j.type)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return jobs.filter((j) => {
      const matchesDept = dept === 'All' || j.department === dept;
      const matchesType = type === 'All' || j.type === type;
      const matchesQuery =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.department.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.type.toLowerCase().includes(q);

      return matchesDept && matchesType && matchesQuery;
    });
  }, [dept, type, query]);

  const stats = useMemo(() => {
    const remoteCount = jobs.filter((j) => j.remote).length;
    const fullTimeCount = jobs.filter((j) => j.type === 'Full-time').length;
    const deptCount = new Set(jobs.map((j) => j.department)).size;

    return [
      { label: 'Open Roles', value: jobs.length },
      { label: 'Departments', value: deptCount },
      { label: 'Remote Roles', value: remoteCount },
      { label: 'Full-time', value: fullTimeCount },
    ];
  }, []);

  return (
    <section className={`relative isolate overflow-hidden transition-colors duration-700 ${
      theme === 'light'
        ? 'bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_28%),radial-gradient(circle_at_top_right,rgba(34,211,238,0.06),transparent_22%),linear-gradient(180deg,#EBF1FD_0%,#F4F6FB_45%,#EBF1FD_100%)]'
        : 'bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_28%),radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_22%),linear-gradient(180deg,#050816_0%,#071225_45%,#050816_100%)]'
    }`}>
      <div className={`absolute inset-0 transition-colors duration-700 ${
        theme === 'light'
          ? 'bg-[linear-gradient(rgba(15,32,87,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,32,87,0.03)_1px,transparent_1px)] bg-size-[72px_72px] opacity-10'
          : 'bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[72px_72px] opacity-20'
      }`} />
      <div className={`absolute inset-0 transition-colors duration-700 ${
        theme === 'light'
          ? 'bg-[radial-gradient(circle_at_center,rgba(44,111,235,0.06),transparent_45%)]'
          : 'bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.08),transparent_45%)]'
      }`} />

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto mb-12 max-w-4xl text-center"
        >
          <div className={`mb-4 inline-flex items-center rounded-full border px-4 py-1 text-[11px] font-medium tracking-[0.28em] backdrop-blur-md ${
            theme === 'light'
              ? 'border-signal-blue/20 bg-signal-blue/10 text-signal-blue'
              : 'border-cyan-400/15 bg-cyan-400/10 text-cyan-100/90'
          }`}>
            CAREERS AT COGINSYST
          </div>

          <h2 className={`text-4xl font-semibold tracking-tight md:text-6xl transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-white'
          }`}>
            Join the Intelligence
          </h2>

          <p className={`mx-auto mt-4 max-w-2xl text-sm leading-7 md:text-base transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-slate-300'
          }`}>
            We are looking for engineers who like clean systems, direct communication,
            and shipping work that stays reliable when it matters most.
          </p>
        </motion.div>

        <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * index, duration: 0.45 }}
              className={`rounded-2xl border p-4 text-center backdrop-blur-xl shadow-[0_18px_70px_rgba(0,0,0,0.15)] transition-colors duration-700 ${
                theme === 'light'
                  ? 'border-border bg-white shadow-deep-navy/5'
                  : 'border-white/10 bg-white/4 shadow-[0_18px_70px_rgba(0,0,0,0.25)]'
              }`}
            >
              <div className={`text-2xl font-semibold transition-colors duration-700 ${
                theme === 'light' ? 'text-deep-navy' : 'text-white'
              }`}>
                {item.value}
              </div>
              <div className={`mt-1 text-xs uppercase tracking-[0.24em] transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-500' : 'text-slate-300'
              }`}>
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className={`mb-8 rounded-3xl border p-4 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.15)] md:p-5 transition-colors duration-700 ${
          theme === 'light'
            ? 'border-border bg-white/80 shadow-deep-navy/5'
            : 'border-white/10 bg-white/4 shadow-[0_24px_80px_rgba(0,0,0,0.22)]'
        }`}>
          <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div className={`rounded-2xl border px-4 py-3 transition-colors duration-700 ${
              theme === 'light'
                ? 'border-border bg-ice-tint/50'
                : 'border-white/10 bg-black/15'
            }`}>
              <label className={`mb-2 block text-xs font-medium uppercase tracking-[0.24em] transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-500' : 'text-slate-300'
              }`}>
                Search Roles
              </label>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Title, department, location..."
                className={`w-full bg-transparent text-sm outline-none transition-colors duration-700 ${
                  theme === 'light'
                    ? 'text-deep-navy placeholder:text-gray-400'
                    : 'text-white placeholder:text-slate-500'
                }`}
              />
            </div>

            <div className={`rounded-2xl border px-4 py-3 transition-colors duration-700 ${
              theme === 'light'
                ? 'border-border bg-ice-tint/50'
                : 'border-white/10 bg-black/15'
            }`}>
              <label className={`mb-2 block text-xs font-medium uppercase tracking-[0.24em] transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-500' : 'text-slate-300'
              }`}>
                Department
              </label>
              <div className="flex flex-wrap gap-2">
                {departments.map((d) => {
                  const active = dept === d;
                  return (
                    <button
                      key={d}
                      onClick={() => setDept(d)}
                      className={[
                        'rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200',
                        active
                          ? theme === 'light'
                            ? 'border-signal-blue/30 bg-signal-blue/15 text-signal-blue'
                            : 'border-cyan-300/25 bg-cyan-300/15 text-white'
                          : theme === 'light'
                            ? 'border-border bg-white/50 text-deep-navy hover:bg-signal-blue/10'
                            : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10',
                      ].join(' ')}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`rounded-2xl border px-4 py-3 transition-colors duration-700 ${
              theme === 'light'
                ? 'border-border bg-ice-tint/50'
                : 'border-white/10 bg-black/15'
            }`}>
              <label className={`mb-2 block text-xs font-medium uppercase tracking-[0.24em] transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-500' : 'text-slate-300'
              }`}>
                Type
              </label>
              <div className="flex flex-wrap gap-2">
                {types.map((t) => {
                  const active = type === t;
                  return (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={[
                        'rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200',
                        active
                          ? theme === 'light'
                            ? 'border-signal-blue/30 bg-signal-blue/15 text-signal-blue'
                            : 'border-cyan-300/25 bg-cyan-300/15 text-white'
                          : theme === 'light'
                            ? 'border-border bg-white/50 text-deep-navy hover:bg-signal-blue/10'
                            : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10',
                      ].join(' ')}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <motion.div layout className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className={`rounded-3xl border px-6 py-16 text-center backdrop-blur-xl transition-colors duration-700 ${
                  theme === 'light'
                    ? 'border-border bg-white/80 text-gray-600'
                    : 'border-white/10 bg-white/4 text-slate-300'
                }`}
              >
                <div className="mb-3 text-4xl">🔍</div>
                <p className={`text-lg font-medium transition-colors duration-700 ${
                  theme === 'light' ? 'text-deep-navy' : 'text-white'
                }`}>
                  No jobs match your filters.
                </p>
                <p className={`mt-2 text-sm transition-colors duration-700 ${
                  theme === 'light' ? 'text-gray-500' : 'text-slate-300'
                }`}>
                  Try a different department, job type, or search term.
                </p>
              </motion.div>
            ) : (
              filtered.map((job: Job, index) => (
                <motion.article
                  key={job.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                  transition={{ delay: index * 0.03, duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-3xl border p-5 shadow-[0_24px_80px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-colors duration-700 ${
                    theme === 'light'
                      ? 'border-border bg-white/90 shadow-deep-navy/5'
                      : 'border-white/10 bg-white/4 shadow-[0_24px_80px_rgba(0,0,0,0.22)]'
                  }`}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                   <div className="min-w-0">
                      <div className="mb-3 flex flex-wrap gap-2">
                        <Badge label={job.department} type="internal" />
                        <Badge
                          label={job.type}
                          type={job.type === 'Full-time' ? 'active' : 'beta'}
                        />
                        <Badge label={job.remote ? 'Remote' : 'On-site'} type="new" />
                      </div>

                      <h3 className={`truncate text-xl font-semibold tracking-tight transition-colors duration-700 ${
                        theme === 'light' ? 'text-deep-navy' : 'text-white'
                      }`}>
                        {job.title}
                      </h3>

                      <p className={`mt-2 text-sm transition-colors duration-700 ${
                        theme === 'light' ? 'text-gray-500' : 'text-slate-300'
                      }`}>
                        {job.location}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <Button variant="outline" className="shrink-0">
                        View role
                      </Button>
                      <Button className="shrink-0">Apply now</Button>
                    </div>
                  </div>
                </motion.article>
              ))
            )}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 text-center">
          <p className={`text-sm transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-slate-300'
          }`}>
            Don&apos;t see a role that fits?{' '}
            <a
              href="mailto:careers@coginsyst.com"
              className={`font-medium transition-colors hover:underline ${
                theme === 'light'
                  ? 'text-signal-blue hover:text-deep-navy'
                  : 'text-cyan-200 hover:text-cyan-100'
              }`}
            >
              Send us your resume
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}