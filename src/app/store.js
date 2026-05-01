import { configureStore } from '@reduxjs/toolkit';
import resumeReducer from '../features/resumeSlice.js';

export const store = configureStore({
  reducer: {
    resume: resumeReducer,
  },
});
