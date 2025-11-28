import { configureStore } from '@reduxjs/toolkit';
import notesReducer from './features/notesSlice';

// ERROR CAUSE: If you have "export default store", change it to this:
export const store = configureStore({
  reducer: {
    notes: notesReducer,
  },
});