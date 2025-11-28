import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://localhost:7015/Notes';

export const fetchNotes = createAsyncThunk('notes/fetchNotes', async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const createNote = createAsyncThunk('notes/createNote', async (noteData) => {
  const response = await axios.post(API_URL, noteData);
  return response.data;
});

export const updateNote = createAsyncThunk('notes/updateNote', async ({ id, data }) => {
   const payload = { ...data, id: id };
  
  await axios.put(`${API_URL}/${id}`, payload);
  return payload;
});

export const deleteNote = createAsyncThunk('notes/deleteNote', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const notesSlice = createSlice({
  name: 'notes',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(createNote.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        // Robust find index logic
        const index = state.items.findIndex(note => 
          (note.id || note.Id) === (action.payload.id || action.payload.Id)
        );
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload };
        }
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.items = state.items.filter(note => 
          (note.id || note.Id) !== action.payload
        );
      });
  },
});

export default notesSlice.reducer;