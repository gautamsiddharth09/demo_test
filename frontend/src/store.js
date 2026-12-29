import { configureStore, createSlice } from '@reduxjs/toolkit';

const discoverySlice = createSlice({
  name: 'discovery',
  initialState: { query: '', selectedTrack: 'All exams', menuOpen: false },
  reducers: {
    setQuery: (state, action) => { state.query = action.payload; },
    setTrack: (state, action) => { state.selectedTrack = action.payload; },
    setMenuOpen: (state, action) => { state.menuOpen = action.payload; }
  }
});

export const { setQuery, setTrack, setMenuOpen } = discoverySlice.actions;
export const store = configureStore({ reducer: { discovery: discoverySlice.reducer } });