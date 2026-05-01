import { Plus, Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, deleteItem, updateItem } from '../../features/resumeSlice.js';
import FormField from './FormField.jsx';

const configs = {
  experience: {
    title: 'Experience',
    addLabel: 'Add Experience',
    fields: [
      ['company', 'Company'],
      ['role', 'Role'],
      ['location', 'Location'],
      ['start', 'Start'],
      ['end', 'End'],
      ['description', 'Highlights', true],
    ],
  },
  education: {
    title: 'Education',
    addLabel: 'Add Education',
    fields: [
      ['school', 'School'],
      ['degree', 'Degree'],
      ['location', 'Location'],
      ['start', 'Start'],
      ['end', 'End'],
      ['details', 'Details', true],
    ],
  },
  skills: {
    title: 'Skills',
    addLabel: 'Add Skill',
    fields: [
      ['name', 'Skill'],
      ['level', 'Level'],
    ],
  },
  projects: {
    title: 'Projects',
    addLabel: 'Add Project',
    fields: [
      ['name', 'Project'],
      ['link', 'Link'],
      ['tech', 'Tech stack'],
      ['description', 'Description', true],
    ],
  },
};

export default function RepeaterForm({ section }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.resume.resume[section]);
  const config = configs[section];

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-extrabold text-slate-800 dark:text-slate-100">
              {config.title} {index + 1}
            </p>
            <button
              type="button"
              onClick={() => dispatch(deleteItem({ section, id: item.id }))}
              className="grid h-9 w-9 place-items-center rounded-xl bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white dark:bg-rose-500/10"
              aria-label={`Delete ${config.title}`}
              title={`Delete ${config.title}`}
            >
              <Trash2 size={16} />
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {config.fields.map(([field, label, textarea]) => (
              <div key={field} className={textarea ? 'sm:col-span-2' : ''}>
                <FormField
                  label={label}
                  value={item[field]}
                  textarea={textarea}
                  onChange={(value) => dispatch(updateItem({ section, id: item.id, changes: { [field]: value } }))}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => dispatch(addItem(section))}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-blue-300 bg-blue-50 px-4 py-3 font-bold text-blue-700 transition hover:border-blue-500 hover:bg-blue-100 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-200"
      >
        <Plus size={18} /> {config.addLabel}
      </button>
    </div>
  );
}
