import { BriefcaseBusiness, FolderKanban, GraduationCap, UserRound, WandSparkles } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveStep } from '../../features/resumeSlice.js';

const steps = [
  { label: 'Profile', icon: UserRound },
  { label: 'Experience', icon: BriefcaseBusiness },
  { label: 'Education', icon: GraduationCap },
  { label: 'Skills', icon: WandSparkles },
  { label: 'Projects', icon: FolderKanban },
];

export default function StepTabs() {
  const dispatch = useDispatch();
  const activeStep = useSelector((state) => state.resume.activeStep);

  return (
    <div className="grid grid-cols-5 gap-2">
      {steps.map(({ label, icon: Icon }, index) => (
        <button
          key={label}
          type="button"
          onClick={() => dispatch(setActiveStep(index))}
          className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl border px-2 text-xs font-bold transition ${
            activeStep === index
              ? 'border-blue-500 bg-blue-600 text-white shadow-glow'
              : 'border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          <Icon size={17} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
