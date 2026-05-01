import { markSaved, STORAGE_KEY } from '../features/resumeSlice.js';

let timeout;
let lastSnapshot = '';

export const attachAutosave = (store) => {
  store.subscribe(() => {
    const state = store.getState().resume;
    const snapshot = JSON.stringify({
      resume: state.resume,
      sections: state.sections,
      template: state.template,
      activeStep: state.activeStep,
      darkMode: state.darkMode,
    });

    if (snapshot === lastSnapshot) return;
    lastSnapshot = snapshot;

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const currentState = store.getState().resume;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...currentState, lastSaved: new Date().toISOString() }));
      store.dispatch(markSaved());
    }, 350);
  });
};
