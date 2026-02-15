import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api } from '../../api/client';
import type { Board } from '../../types';

interface BoardsState {
  boards: Board[];
  loading: boolean;
  error: string | null;
}

const initialState: BoardsState = {
  boards: [],
  loading: false,
  error: null,
};

export const fetchBoards = createAsyncThunk(
  'boards/fetch',
  async (_, { rejectWithValue }) => {
    const { data, error } = await api.get<{ boards: Board[] }>('/boards');
    if (error) return rejectWithValue(error);
    return data!.boards;
  }
);

export const createBoard = createAsyncThunk(
  'boards/create',
  async (name: string, { rejectWithValue }) => {
    const { data, error } = await api.post<{ board: Board }>('/boards', { name });
    if (error) return rejectWithValue(error);
    return data!.board;
  }
);

export const updateBoard = createAsyncThunk(
  'boards/update',
  async (
    { boardId, name }: { boardId: string; name: string },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.patch<{ board: Board }>(`/boards/${boardId}`, {
      name,
    });
    if (error) return rejectWithValue(error);
    return data!.board;
  }
);

export const deleteBoard = createAsyncThunk(
  'boards/delete',
  async (boardId: string, { rejectWithValue }) => {
    const { error } = await api.delete<{ message: string }>(`/boards/${boardId}`);
    if (error) return rejectWithValue(error);
    return boardId;
  }
);

const boardsSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoards.fulfilled, (s, a: PayloadAction<Board[]>) => {
        s.boards = a.payload;
        s.loading = false;
      })
      .addCase(fetchBoards.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchBoards.rejected, (s, a) => {
        s.error = (a.payload as string) || null;
        s.loading = false;
      })
      .addCase(createBoard.fulfilled, (s, a: PayloadAction<Board>) => {
        s.boards.unshift({ ...a.payload, role: 'admin' });
      })
      .addCase(updateBoard.fulfilled, (s, a: PayloadAction<Board>) => {
        const i = s.boards.findIndex((b) => b._id === a.payload._id);
        if (i !== -1) s.boards[i] = { ...s.boards[i], ...a.payload };
      })
      .addCase(deleteBoard.fulfilled, (s, action: PayloadAction<string>) => {
        s.boards = s.boards.filter((b) => b._id !== action.payload);
      });
  },
});

export default boardsSlice.reducer;
