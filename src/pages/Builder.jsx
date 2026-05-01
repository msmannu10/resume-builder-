import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import AppShell from '../components/layout/AppShell.jsx';
import BuilderToolbar from '../components/layout/BuilderToolbar.jsx';
import EditorPanel from '../components/forms/EditorPanel.jsx';
import ResumePreview from '../components/resume/ResumePreview.jsx';
import SectionReorder from '../components/resume/SectionReorder.jsx';

export default function Builder() {
  return (
    <AppShell>
      <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
        <div className="mb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <Home size={16} /> Dashboard
          </Link>
        </div>
        <BuilderToolbar />
        <div className="mt-6 grid gap-6 xl:grid-cols-[520px_1fr]">
          <div className="space-y-6">
            <SectionReorder />
            <EditorPanel />
          </div>
          <section className="min-h-[calc(100vh-170px)] overflow-auto rounded-[1.7rem] border border-white/60 bg-slate-200/70 p-4 shadow-inner dark:border-slate-800 dark:bg-slate-950 sm:p-8">
            <div className="flex justify-center">
              <ResumePreview />
            </div>
          </section>
        </div>
      </main>
    </AppShell>
  );
}
