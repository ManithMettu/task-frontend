/**
 * Dashboard Page
 * 
 * Main dashboard displaying all boards for the current user.
 * Allows creating, renaming, and deleting boards.
 * 
 * Features:
 * - List all user's boards
 * - Create new board
 * - Rename existing boards
 * - Delete boards (admin only)
 * - Display user's role on each board
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchBoards,
  createBoard,
  updateBoard,
  deleteBoard,
} from '../store/slices/boardsSlice';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { boards, loading } = useAppSelector((s) => s.boards);
  const [createName, setCreateName] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  // Fetch boards on component mount
  useEffect(() => {
    dispatch(fetchBoards());
  }, [dispatch]);

  /**
   * Handle creating a new board
   */
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createName.trim()) return;
    await dispatch(createBoard(createName.trim()));
    setCreateName('');
    setShowCreateModal(false);
  };

  /**
   * Handle updating board name
   */
  const handleUpdate = async (boardId: string) => {
    if (!editName.trim()) return;
    await dispatch(updateBoard({ boardId, name: editName.trim() }));
    setEditingId(null);
    setEditName('');
  };

  /**
   * Handle deleting a board
   */
  const handleDelete = async (boardId: string, name: string) => {
    if (!window.confirm(`Delete board "${name}"?`)) return;
    await dispatch(deleteBoard(boardId));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header with create button */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-slate-800">Your boards</h1>
        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-light"
        >
          Create a board
        </button>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="text-slate-600">Loading boards...</div>
      ) : (
        /* Boards grid */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {boards.map((board) => (
            <div
              key={board._id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md"
            >
              {/* Edit mode */}
              {editingId === board._id ? (
                <div className="space-y-2">
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleUpdate(board._id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    className="w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-white focus:border-primary focus:outline-none"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdate(board._id)}
                      className="rounded bg-primary px-2 py-1 text-sm text-white hover:bg-primary-light"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="rounded bg-neutral px-2 py-1 text-sm text-white hover:bg-neutral-dark"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                /* View mode */
                <>
                  <div className="mb-2 flex items-start justify-between gap-2">
                    {/* Board name - links to board view */}
                    <Link
                      to={`/board/${board._id}`}
                      className="font-medium text-slate-800 hover:text-secondary hover:underline"
                    >
                      {board.name}
                    </Link>
                    
                    {/* Admin actions */}
                    {board.role === 'admin' && (
                      <div className="flex gap-1">
                        {/* Rename button */}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(board._id);
                            setEditName(board.name);
                          }}
                          className="text-neutral hover:text-slate-900"
                          aria-label="Rename"
                        >
                          ✎
                        </button>
                        {/* Delete button */}
                        <button
                          type="button"
                          onClick={() => handleDelete(board._id, board.name)}
                          className="text-neutral hover:text-danger"
                          aria-label="Delete"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                  {/* User's role on this board */}
                  <span className="text-xs text-slate-600 capitalize">{board.role}</span>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Create board modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">Create a board</h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            
            {/* Create form */}
            <form onSubmit={handleCreate} className="space-y-3">
              <input
                value={createName}
                onChange={(e) => setCreateName(e.target.value)}
                placeholder="Board name"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-800 placeholder-slate-500 focus:border-primary focus:outline-none"
                autoFocus
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-light"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
