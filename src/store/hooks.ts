/**
 * Redux Store Hooks
 * 
 * Typed versions of Redux hooks for use throughout the application.
 * These hooks provide type safety and autocomplete for state and dispatch.
 * 
 * Usage:
 * ```typescript
 * const dispatch = useAppDispatch();
 * const user = useAppSelector((state) => state.auth.user);
 * ```
 */

import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './index';

/**
 * Typed dispatch hook
 * Use instead of plain `useDispatch` for type safety with thunks
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Typed selector hook
 * Use instead of plain `useSelector` for type-safe state access
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
