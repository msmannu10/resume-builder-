import { GripVertical } from 'lucide-react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { reorderSections } from '../../features/resumeSlice.js';

const names = {
  personal: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
};

export default function SectionReorder() {
  const dispatch = useDispatch();
  const sections = useSelector((state) => state.resume.sections);
  const [dragged, setDragged] = useState(null);

  const move = (target) => {
    if (!dragged || dragged === target) return;
    const next = [...sections];
    const from = next.indexOf(dragged);
    const to = next.indexOf(target);
    next.splice(from, 1);
    next.splice(to, 0, dragged);
    dispatch(reorderSections(next));
  };

  return (
    <div className="rounded-[1.5rem] border border-white/60 bg-white p-4 shadow-premium dark:border-slate-800 dark:bg-slate-900">
      <p className="mb-3 text-sm font-extrabold">Drag & Drop Sections</p>
      <div className="space-y-2">
        {sections.map((section) => (
          <button
            key={section}
            type="button"
            draggable
            onDragStart={() => setDragged(section)}
            onDragEnter={() => move(section)}
            onDragEnd={() => setDragged(null)}
            onDragOver={(event) => event.preventDefault()}
            className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm font-semibold transition ${
              dragged === section
                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/10'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
            }`}
          >
            <GripVertical size={17} className="text-slate-400" />
            {names[section]}
          </button>
        ))}
      </div>
    </div>
  );
}
