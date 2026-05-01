import { createSlice, nanoid } from '@reduxjs/toolkit';
import { defaultResume, defaultSections } from '../data/sampleResume.js';

const STORAGE_KEY = 'resumely-pro-state';

const emptyItems = {
  experience: {
    company: '',
    role: '',
    location: '',
    start: '',
    end: '',
    description: '',
  },
  education: {
    school: '',
    degree: '',
    location: '',
    start: '',
    end: '',
    details: '',
  },
  skills: {
    name: '',
    level: 'Intermediate',
  },
  projects: {
    name: '',
    link: '',
    description: '',
    tech: '',
  },
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const initialState =
  loadState() ?? {
    resume: defaultResume,
    sections: defaultSections,
    template: 'modern',
    activeStep: 0,
    darkMode: false,
    lastSaved: null,
  };

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    updatePersonal(state, action) {
      state.resume.personal = { ...state.resume.personal, ...action.payload };
    },
    addItem: {
      reducer(state, action) {
        const { section, item } = action.payload;
        state.resume[section].push(item);
      },
      prepare(section) {
        return {
          payload: {
            section,
            item: { id: nanoid(), ...emptyItems[section] },
          },
        };
      },
    },
    updateItem(state, action) {
      const { section, id, changes } = action.payload;
      const target = state.resume[section].find((item) => item.id === id);
      if (target) Object.assign(target, changes);
    },
    deleteItem(state, action) {
      const { section, id } = action.payload;
      state.resume[section] = state.resume[section].filter((item) => item.id !== id);
    },
    setTemplate(state, action) {
      state.template = action.payload;
    },
    setActiveStep(state, action) {
      state.activeStep = action.payload;
    },
    nextStep(state) {
      state.activeStep = Math.min(state.activeStep + 1, 4);
    },
    previousStep(state) {
      state.activeStep = Math.max(state.activeStep - 1, 0);
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    reorderSections(state, action) {
      state.sections = action.payload;
    },
    resetResume() {
      return {
        resume: defaultResume,
        sections: defaultSections,
        template: 'modern',
        activeStep: 0,
        darkMode: false,
        lastSaved: null,
      };
    },
    markSaved(state) {
      state.lastSaved = new Date().toISOString();
    },
  },
});

export const {
  addItem,
  deleteItem,
  markSaved,
  nextStep,
  previousStep,
  reorderSections,
  resetResume,
  setActiveStep,
  setTemplate,
  toggleDarkMode,
  updateItem,
  updatePersonal,
} = resumeSlice.actions;

export { STORAGE_KEY };
export default resumeSlice.reducer;
