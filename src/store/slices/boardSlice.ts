import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api } from '../../api/client';
import type { Board, List, Card, Comment, Activity, BoardMember } from '../../types';

interface BoardState {
  board: Board | null;
  lists: List[];
  cards: Card[];
  members: BoardMember[];
  cardDetail: {
    card: Card | null;
    comments: Comment[];
    activities: Activity[];
  } | null;
  loading: boolean;
  listsLoading: boolean;
  error: string | null;
}

const initialState: BoardState = {
  board: null,
  lists: [],
  cards: [],
  members: [],
  cardDetail: null,
  loading: false,
  listsLoading: false,
  error: null,
};

export const fetchBoard = createAsyncThunk(
  'board/fetch',
  async (boardId: string, { rejectWithValue }) => {
    const { data, error } = await api.get<{ board: Board }>(`/boards/${boardId}`);
    if (error) return rejectWithValue(error);
    return data!.board;
  }
);

export const fetchLists = createAsyncThunk(
  'board/fetchLists',
  async (boardId: string, { rejectWithValue }) => {
    const { data, error } = await api.get<{ lists: List[] }>(
      `/boards/${boardId}/lists`
    );
    if (error) return rejectWithValue(error);
    return { boardId, lists: data!.lists };
  }
);

export const fetchCards = createAsyncThunk(
  'board/fetchCards',
  async (boardId: string, { rejectWithValue }) => {
    const { data, error } = await api.get<{ cards: Card[] }>(
      `/boards/${boardId}/cards`
    );
    if (error) return rejectWithValue(error);
    return { boardId, cards: data!.cards };
  }
);

export const fetchMembers = createAsyncThunk(
  'board/fetchMembers',
  async (boardId: string, { rejectWithValue }) => {
    const { data, error } = await api.get<{ members: BoardMember[] }>(
      `/boards/${boardId}/members`
    );
    if (error) return rejectWithValue(error);
    return data!.members;
  }
);

export const createList = createAsyncThunk(
  'board/createList',
  async (
    { boardId, title }: { boardId: string; title: string },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.post<{ list: List }>(
      `/boards/${boardId}/lists`,
      { title }
    );
    if (error) return rejectWithValue(error);
    return data!.list;
  }
);

export const updateList = createAsyncThunk(
  'board/updateList',
  async (
    {
      boardId,
      listId,
      title,
      order,
    }: { boardId: string; listId: string; title?: string; order?: number },
    { rejectWithValue }
  ) => {
    const body: { title?: string; order?: number } = {};
    if (title !== undefined) body.title = title;
    if (order !== undefined) body.order = order;
    const { data, error } = await api.patch<{ list: List }>(
      `/boards/${boardId}/lists/${listId}`,
      body
    );
    if (error) return rejectWithValue(error);
    return data!.list;
  }
);

export const deleteList = createAsyncThunk(
  'board/deleteList',
  async (
    { boardId, listId }: { boardId: string; listId: string },
    { rejectWithValue }
  ) => {
    const { error } = await api.delete(`/boards/${boardId}/lists/${listId}`);
    if (error) return rejectWithValue(error);
    return listId;
  }
);

export const reorderLists = createAsyncThunk(
  'board/reorderLists',
  async (
    { boardId, listIds }: { boardId: string; listIds: string[] },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.post<{ lists: List[] }>(
      `/boards/${boardId}/lists/reorder`,
      { listIds }
    );
    if (error) return rejectWithValue(error);
    return data!.lists;
  }
);

export const createCard = createAsyncThunk(
  'board/createCard',
  async (
    payload: {
      boardId: string;
      listId: string;
      title: string;
      description?: string;
      dueDate?: string;
      labels?: string[];
    },
    { rejectWithValue }
  ) => {
    const { boardId, ...body } = payload;
    const { data, error } = await api.post<{ card: Card }>(
      `/boards/${boardId}/cards`,
      body
    );
    if (error) return rejectWithValue(error);
    return data!.card;
  }
);

export const updateCard = createAsyncThunk(
  'board/updateCard',
  async (
    payload: {
      boardId: string;
      cardId: string;
      title?: string;
      description?: string;
      dueDate?: string | null;
      labels?: string[];
      listId?: string;
      order?: number;
    },
    { rejectWithValue }
  ) => {
    const { boardId, cardId, ...body } = payload;
    const { data, error } = await api.patch<{ card: Card }>(
      `/boards/${boardId}/cards/${cardId}`,
      body
    );
    if (error) return rejectWithValue(error);
    return data!.card;
  }
);

export const deleteCard = createAsyncThunk(
  'board/deleteCard',
  async (
    { boardId, cardId }: { boardId: string; cardId: string },
    { rejectWithValue }
  ) => {
    const { error } = await api.delete(
      `/boards/${boardId}/cards/${cardId}`
    );
    if (error) return rejectWithValue(error);
    return cardId;
  }
);

export const fetchCardDetail = createAsyncThunk(
  'board/fetchCardDetail',
  async (
    { boardId, cardId }: { boardId: string; cardId: string },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.get<{
      card: Card;
      comments: Comment[];
      activities: Activity[];
    }>(`/boards/${boardId}/cards/${cardId}`);
    if (error) return rejectWithValue(error);
    return data!;
  }
);

export const addAttachment = createAsyncThunk(
  'board/addAttachment',
  async (
    {
      boardId,
      cardId,
      name,
      mimeType,
      size,
      data,
    }: { boardId: string; cardId: string; name: string; mimeType: string; size: number; data: string },
    { rejectWithValue }
  ) => {
    const { data: responseData, error } = await api.post<{ card: Card }>(
      `/boards/${boardId}/cards/${cardId}/attachments`,
      { name, mimeType, size, data }
    );
    if (error) return rejectWithValue(error);
    return responseData!.card;
  }
);

export const addComment = createAsyncThunk(
  'board/addComment',
  async (
    { boardId, cardId, text }: { boardId: string; cardId: string; text: string },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.post<{ comment: Comment }>(
      `/boards/${boardId}/cards/${cardId}/comments`,
      { text }
    );
    if (error) return rejectWithValue(error);
    return data!.comment;
  }
);

export const inviteMember = createAsyncThunk(
  'board/inviteMember',
  async (
    {
      boardId,
      email,
      role,
    }: { boardId: string; email: string; role: 'admin' | 'editor' | 'viewer' },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.post<{ member: BoardMember }>(
      `/boards/${boardId}/members/invite`,
      { email, role }
    );
    if (error) return rejectWithValue(error);
    return data!.member;
  }
);

export const updateMemberRole = createAsyncThunk(
  'board/updateMemberRole',
  async (
    {
      boardId,
      memberId,
      role,
    }: { boardId: string; memberId: string; role: 'admin' | 'editor' | 'viewer' },
    { rejectWithValue }
  ) => {
    const { data, error } = await api.patch<{ member: BoardMember }>(
      `/boards/${boardId}/members/${memberId}`,
      { role }
    );
    if (error) return rejectWithValue(error);
    return data!.member;
  }
);

export const removeMember = createAsyncThunk(
  'board/removeMember',
  async (
    { boardId, memberId }: { boardId: string; memberId: string },
    { rejectWithValue }
  ) => {
    const { error } = await api.delete(
      `/boards/${boardId}/members/${memberId}`
    );
    if (error) return rejectWithValue(error);
    return memberId;
  }
);

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    setBoard(state, a: PayloadAction<Board | null>) {
      state.board = a.payload;
    },
    setLists(state, a: PayloadAction<List[]>) {
      state.lists = a.payload;
    },
    setCards(state, a: PayloadAction<Card[]>) {
      state.cards = a.payload;
    },
    closeCardDetail(state) {
      state.cardDetail = null;
    },
    resetBoard(state) {
      state.board = null;
      state.lists = [];
      state.cards = [];
      state.members = [];
      state.cardDetail = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoard.fulfilled, (s, a: PayloadAction<Board>) => {
        s.board = a.payload;
        s.loading = false;
      })
      .addCase(fetchBoard.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchBoard.rejected, (s, a) => {
        s.error = (a.payload as string) || null;
        s.loading = false;
      })
      .addCase(fetchLists.fulfilled, (s, a: PayloadAction<{ boardId: string; lists: List[] }>) => {
        if (s.board?._id === a.payload.boardId) s.lists = a.payload.lists;
      })
      .addCase(fetchCards.fulfilled, (s, a: PayloadAction<{ boardId: string; cards: Card[] }>) => {
        if (s.board?._id === a.payload.boardId) s.cards = a.payload.cards;
      })
      .addCase(fetchMembers.fulfilled, (s, a: PayloadAction<BoardMember[]>) => {
        s.members = a.payload;
      })
      .addCase(createList.fulfilled, (s, a: PayloadAction<List>) => {
        s.lists.push(a.payload);
      })
      .addCase(updateList.fulfilled, (s, a: PayloadAction<List>) => {
        const i = s.lists.findIndex((l) => l._id === a.payload._id);
        if (i !== -1) s.lists[i] = { ...s.lists[i], ...a.payload };
      })
      .addCase(deleteList.fulfilled, (s, a: PayloadAction<string>) => {
        s.lists = s.lists.filter((l) => l._id !== a.payload);
        s.cards = s.cards.filter((c) => (typeof c.list === 'object' ? c.list._id : c.list) !== a.payload);
      })
      .addCase(reorderLists.fulfilled, (s, a: PayloadAction<List[]>) => {
        s.lists = a.payload;
      })
      .addCase(createCard.fulfilled, (s, a: PayloadAction<Card>) => {
        s.cards.push(a.payload);
      })
      .addCase(updateCard.fulfilled, (s, a: PayloadAction<Card>) => {
        const i = s.cards.findIndex((c) => c._id === a.payload._id);
        if (i !== -1) s.cards[i] = { ...s.cards[i], ...a.payload };
        if (s.cardDetail?.card?._id === a.payload._id) {
          s.cardDetail = { ...s.cardDetail, card: { ...s.cardDetail.card, ...a.payload } };
        }
      })
      .addCase(deleteCard.fulfilled, (s, a: PayloadAction<string>) => {
        s.cards = s.cards.filter((c) => c._id !== a.payload);
        if (s.cardDetail?.card?._id === a.payload) s.cardDetail = null;
      })
      .addCase(
        fetchCardDetail.fulfilled,
        (
          s,
          a: PayloadAction<{ card: Card; comments: Comment[]; activities: Activity[] }>
        ) => {
          s.cardDetail = {
            card: a.payload.card,
            comments: a.payload.comments,
            activities: a.payload.activities,
          };
        }
      )
      .addCase(addAttachment.fulfilled, (s, a: PayloadAction<Card>) => {
        const i = s.cards.findIndex((c) => c._id === a.payload._id);
        if (i !== -1) s.cards[i] = { ...s.cards[i], ...a.payload };
        if (s.cardDetail?.card?._id === a.payload._id) {
          s.cardDetail = { ...s.cardDetail, card: { ...s.cardDetail.card, ...a.payload } };
        }
      })
      .addCase(addComment.fulfilled, (s, a: PayloadAction<Comment>) => {
        if (s.cardDetail) s.cardDetail.comments.unshift(a.payload);
      })
      .addCase(inviteMember.fulfilled, (s, a: PayloadAction<BoardMember>) => {
        s.members.push(a.payload);
      })
      .addCase(updateMemberRole.fulfilled, (s, a: PayloadAction<BoardMember>) => {
        const i = s.members.findIndex((m) => m._id === a.payload._id);
        if (i !== -1) s.members[i] = { ...s.members[i], ...a.payload };
      })
      .addCase(removeMember.fulfilled, (s, a: PayloadAction<string>) => {
        s.members = s.members.filter((m) => m._id !== a.payload);
      });
  },
});

export const {
  setBoard,
  setLists,
  setCards,
  closeCardDetail,
  resetBoard,
} = boardSlice.actions;
export default boardSlice.reducer;
