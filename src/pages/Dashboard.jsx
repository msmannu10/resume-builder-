import { ArrowRight, FileCheck2, Layers3, Palette, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppShell from '../components/layout/AppShell.jsx';

const stats = [
  ['3', 'premium templates'],
  ['5', 'editable sections'],
  ['100%', 'local autosave'],
];

const features = [
  { icon: FileCheck2, label: 'ATS-friendly layouts', text: 'Clean hierarchy, readable spacing, and export-ready typography.' },
  { icon: Layers3, label: 'Drag section order', text: 'Move experience, education, skills, and projects to match each role.' },
  { icon: Palette, label: 'Template switching', text: 'Modern, executive, and compact templates share the same data model.' },
  { icon: ShieldCheck, label: 'Private by default', text: 'The resume state is stored in your browser LocalStorage.' },
];

export default function Dashboard() {
  return (
    <AppShell>
      <main className="mx-auto grid max-w-[1500px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_380px]">
        <section className="overflow-hidden rounded-[2rem] border border-white/60 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900">
          <div className="grid min-h-[620px] gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_440px]">
            <div className="flex flex-col justify-center">
              <span className="mb-5 w-fit rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200">
                Premium resume workspace
              </span>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-6xl">
                Build sharper resumes with a live editor built for serious applications.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Create polished resumes with structured content, professional templates, section ordering, autosave, and one-click PDF export.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/builder"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white shadow-glow transition hover:bg-blue-700"
                >
                  Open Builder <ArrowRight size={18} />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-800 transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  View Features
                </a>
              </div>
            </div>
            <div className="relative hidden items-center lg:flex">
              <div className="absolute inset-y-8 left-3 right-0 rounded-[2rem] bg-gradient-to-br from-blue-600 via-cyan-500 to-emerald-400 opacity-90 blur-2xl" />
              <div className="relative w-full rounded-[1.7rem] border border-white/50 bg-white p-5 shadow-premium dark:border-slate-700 dark:bg-slate-950">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Live Preview</p>
                    <p className="text-xl font-extrabold">Manasvi Srivastava</p>
                  </div>
                  <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">ATS Ready</div>
                </div>
                <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                  <div className="h-5 w-3/4 rounded bg-slate-900 dark:bg-white" />
                  <div className="h-3 w-2/3 rounded bg-blue-500" />
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-3 rounded bg-slate-200 dark:bg-slate-700" />
                    <div className="h-3 rounded bg-slate-200 dark:bg-slate-700" />
                    <div className="h-3 rounded bg-slate-200 dark:bg-slate-700" />
                  </div>
                  {['Summary', 'Experience', 'Education', 'Skills'].map((item) => (
                    <div key={item} className="border-t border-slate-200 pt-4 dark:border-slate-800">
                      <p className="mb-3 text-xs font-extrabold uppercase text-blue-600">{item}</p>
                      <div className="space-y-2">
                        <div className="h-3 rounded bg-slate-200 dark:bg-slate-700" />
                        <div className="h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="grid gap-6">
          <div className="rounded-[2rem] border border-white/60 bg-slate-950 p-6 text-white shadow-premium dark:border-slate-800">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">Workspace</p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {stats.map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 p-4">
                  <p className="text-3xl font-extrabold">{value}</p>
                  <p className="mt-1 text-xs text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="features" className="rounded-[2rem] border border-white/60 bg-white p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-3">
              {features.map(({ icon: Icon, label, text }) => (
                <div key={label} className="flex gap-4 rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="font-bold">{label}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </AppShell>
  );
}
