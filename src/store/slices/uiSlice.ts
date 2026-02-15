import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  searchQuery: string;
  filterDue: 'all' | 'overdue' | 'today' | 'week' | 'none';
  filterLabels: string[];
  sidebarOpen: boolean;
}

const initialState: UiState = {
  searchQuery: '',
  filterDue: 'all',
  filterLabels: [],
  sidebarOpen: true,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchQuery(state, a: PayloadAction<string>) {
      state.searchQuery = a.payload;
    },
    setFilterDue(state, a: PayloadAction<UiState['filterDue']>) {
      state.filterDue = a.payload;
    },
    setFilterLabels(state, a: PayloadAction<string[]>) {
      state.filterLabels = a.payload;
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
  },
});

export const { setSearchQuery, setFilterDue, setFilterLabels, toggleSidebar } =
  uiSlice.actions;
export default uiSlice.reducer;
