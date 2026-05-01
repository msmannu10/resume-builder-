import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { nextStep, previousStep } from '../../features/resumeSlice.js';
import PersonalForm from './PersonalForm.jsx';
import RepeaterForm from './RepeaterForm.jsx';
import StepTabs from './StepTabs.jsx';

const panels = [
  { title: 'Personal Information', subtitle: 'Create the first impression recruiters see.', content: <PersonalForm /> },
  { title: 'Experience', subtitle: 'Use bullet-style highlights for measurable impact.', content: <RepeaterForm section="experience" /> },
  { title: 'Education', subtitle: 'Add degrees, institutions, dates, and relevant notes.', content: <RepeaterForm section="education" /> },
  { title: 'Skills', subtitle: 'Keep it focused and role-specific for ATS scans.', content: <RepeaterForm section="skills" /> },
  { title: 'Projects', subtitle: 'Show practical proof of your technical ability.', content: <RepeaterForm section="projects" /> },
];

export default function EditorPanel() {
  const dispatch = useDispatch();
  const activeStep = useSelector((state) => state.resume.activeStep);
  const panel = panels[activeStep];

  return (
    <section className="rounded-[1.7rem] border border-white/60 bg-white p-4 shadow-premium dark:border-slate-800 dark:bg-slate-900 sm:p-5">
      <StepTabs />
      <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
        <div className="mb-5">
          <h2 className="text-xl font-extrabold">{panel.title}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{panel.subtitle}</p>
        </div>
        {panel.content}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
        <button
          type="button"
          onClick={() => dispatch(previousStep())}
          disabled={activeStep === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <button
          type="button"
          onClick={() => dispatch(nextStep())}
          disabled={activeStep === panels.length - 1}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-blue-600"
        >
          Next <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
