import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchBoard,
  fetchLists,
  fetchCards,
  fetchMembers,
  createList,
  reorderLists,
  resetBoard,
  closeCardDetail,
} from '../store/slices/boardSlice';
import ListColumn from '../components/ListColumn';
import CardModal from '../components/CardModal';
import MembersModal from '../components/MembersModal';
import SearchBar from '../components/SearchBar';

export default function BoardView() {
  const { boardId } = useParams<{ boardId: string }>();
  const dispatch = useAppDispatch();
  const {
    board,
    lists,
    cards,
    loading,
    cardDetail,
    members,
  } = useAppSelector((s) => s.board);
  const [listTitle, setListTitle] = useState('');
  const [showMembers, setShowMembers] = useState(false);
  const canEdit = board?.role === 'admin' || board?.role === 'editor';

  useEffect(() => {
    if (!boardId) return;
    dispatch(fetchBoard(boardId));
    dispatch(fetchLists(boardId));
    dispatch(fetchCards(boardId));
    dispatch(fetchMembers(boardId));
    return () => {
      dispatch(resetBoard());
    };
  }, [dispatch, boardId]);

  const handleAddList = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!boardId || !listTitle.trim()) return;
    await dispatch(createList({ boardId, title: listTitle.trim() }));
    setListTitle('');
  };

  const sortedLists = [...lists].sort((a, b) => a.order - b.order);
  const handleMoveList = (listId: string, direction: -1 | 1) => {
    const idx = sortedLists.findIndex((l) => l._id === listId);
    if (idx === -1) return;
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= sortedLists.length) return;
    const newOrder = [...sortedLists];
    [newOrder[idx], newOrder[newIdx]] = [newOrder[newIdx], newOrder[idx]];
    dispatch(reorderLists({ boardId: boardId!, listIds: newOrder.map((l) => l._id) }));
  };

  if (loading && !board) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-100">
        <div className="text-slate-600">Loading board...</div>
      </div>
    );
  }

  if (!board) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-slate-100">
        <p className="text-slate-600">Board not found.</p>
        <Link to="/" className="text-secondary hover:underline">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-slate-100">
      <div className="border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="mx-auto flex max-w-full flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-slate-500 hover:text-slate-800"
              aria-label="Back to dashboard"
            >
              ←
            </Link>
            <h1 className="text-xl font-bold text-slate-800">{board.name}</h1>
            <div className="flex -space-x-2">
              {members.slice(0, 5).map((m) => {
                const u = typeof m.user === 'object' ? m.user : null;
                const name = (u as { name?: string })?.name || '?';
                const initial = name.charAt(0).toUpperCase();
                return (
                  <div
                    key={m._id}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-neutral text-xs font-medium text-white"
                    title={name}
                  >
                    {initial}
                  </div>
                );
              })}
              {members.length > 5 && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-neutral-light text-xs font-medium text-neutral-dark">
                  +{members.length - 5}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SearchBar boardId={boardId!} />
            <button
              type="button"
              onClick={() => setShowMembers(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
              aria-label="Members"
            >
              <span className="text-slate-400">👤</span>
              Members
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-auto bg-slate-100 p-4">
        <div className="flex h-full gap-4">
          {sortedLists.map((list, index) => (
            <ListColumn
                key={list._id}
                list={list}
                boardId={boardId!}
              cards={cards.filter(
                (c) => (typeof c.list === 'object' ? c.list._id : c.list) === list._id
              )}
              canEdit={canEdit}
              canMoveLeft={index > 0}
              canMoveRight={index < sortedLists.length - 1}
              onMoveLeft={() => handleMoveList(list._id, -1)}
              onMoveRight={() => handleMoveList(list._id, 1)}
            />
          ))}
          {canEdit && (
            <form
              onSubmit={handleAddList}
              className="flex h-fit w-72 shrink-0 flex-col rounded-xl border border-dashed border-slate-300 bg-slate-200/60 p-3"
            >
              <input
                value={listTitle}
                onChange={(e) => setListTitle(e.target.value)}
                placeholder="Add a list"
                className="mb-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 placeholder-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="rounded-lg bg-neutral py-2 text-sm font-medium text-white hover:bg-neutral-dark"
              >
                Add list
              </button>
            </form>
          )}
        </div>
      </div>

      {cardDetail && (
        <CardModal
          boardId={boardId!}
          onClose={() => dispatch(closeCardDetail())}
        />
      )}
      {showMembers && (
        <MembersModal
          boardId={boardId!}
          isAdmin={board.role === 'admin'}
          onClose={() => setShowMembers(false)}
        />
      )}
    </div>
  );
}
