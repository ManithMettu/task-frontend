/**
 * Redux Store Configuration
 * 
 * Central store that manages all application state.
 * Combines multiple slice reducers for different features.
 * 
 * State Structure:
 * - auth: User authentication and profile
 * - boards: List of all boards
 * - board: Single board details (lists, cards, members)
 * - ui: UI state (modals, loading, etc.)
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import boardsReducer from './slices/boardsSlice';
import boardReducer from './slices/boardSlice';
import uiReducer from './slices/uiSlice';

/**
 * Redux Store Instance
 * 
 * Configured with Redux Toolkit for:
 * - Automatic Redux DevTools integration
 * - Built-in thunk middleware
 * - Immutability checks in development
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,       // Authentication state
    boards: boardsReducer,   // Boards list state
    board: boardReducer,     // Single board state
    ui: uiReducer,          // UI state
  },
});

/**
 * Root State Type
 * Inferred from store for type-safe selectors
 */
export type RootState = ReturnType<typeof store.getState>;

/**
 * App Dispatch Type
 * Includes thunk actions for async operations
 */
export type AppDispatch = typeof store.dispatch;
