import { Moon, Sun, Sparkles } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkMode } from '../../features/resumeSlice.js';
import { useEffect } from 'react';

export default function AppShell({ children }) {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.resume.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950 transition-colors dark:bg-slate-950 dark:text-slate-50">
      <header className="sticky top-0 z-30 border-b border-white/20 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/82">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600 text-white shadow-glow">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight">Resumely Pro</p>
              <p className="hidden text-xs font-medium text-slate-500 dark:text-slate-400 sm:block">Advanced Resume Builder SaaS</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dispatch(toggleDarkMode())}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>
      {children}
    </div>
  );
}
