import { Download, RotateCcw } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { resetResume, setTemplate } from '../../features/resumeSlice.js';
import { exportResumePdf } from '../../utils/exportPdf.js';

const templates = [
  { value: 'modern', label: 'Modern Template' },
  { value: 'ats', label: 'ATS Template' },
  { value: 'executive', label: 'Executive Template' },
];

export default function BuilderToolbar() {
  const dispatch = useDispatch();
  const template = useSelector((state) => state.resume.template);
  const personal = useSelector((state) => state.resume.resume.personal);
  const lastSaved = useSelector((state) => state.resume.lastSaved);

  const exportPdf = () => {
    const element = document.getElementById('resume-preview');
    const safeName = personal.fullName?.trim().replace(/\s+/g, '-') || 'resume';
    exportResumePdf(element, `${safeName}-resume.pdf`);
  };

  return (
    <div className="flex flex-col gap-3 rounded-[1.5rem] border border-white/60 bg-white p-4 shadow-premium dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-xl font-extrabold">Resume Builder</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {lastSaved ? `Autosaved ${new Date(lastSaved).toLocaleTimeString()}` : 'Autosave ready'}
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          value={template}
          onChange={(event) => dispatch(setTemplate(event.target.value))}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950"
        >
          {templates.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => dispatch(resetResume())}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-rose-200 hover:text-rose-600 dark:border-slate-700 dark:text-slate-200"
        >
          <RotateCcw size={17} /> Reset
        </button>
        <button
          type="button"
          onClick={exportPdf}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-blue-700"
        >
          <Download size={17} /> Download PDF
        </button>
      </div>
    </div>
  );
}
