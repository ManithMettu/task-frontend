import { useState } from 'react';
import { useDrop } from 'react-dnd';
import type { List, Card } from '../types';
import CardItem from './CardItem';
import FileDropZone from './FileDropZone';
import { useAppDispatch } from '../store/hooks';
import { updateCard, updateList, deleteList, createCard, addAttachment } from '../store/slices/boardSlice';
import { api } from '../api/client';

const CARD_TYPE = 'card';

interface ListColumnProps {
  list: List;
  boardId: string;
  cards: Card[];
  canEdit: boolean;
  canMoveLeft?: boolean;
  canMoveRight?: boolean;
  onMoveLeft?: () => void;
  onMoveRight?: () => void;
}

export default function ListColumn({
  list,
  boardId,
  cards: listCards,
  canEdit,
  canMoveLeft,
  canMoveRight,
  onMoveLeft,
  onMoveRight,
}: ListColumnProps) {
  const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(list.title);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDesc, setNewCardDesc] = useState('');
  const [newCardDue, setNewCardDue] = useState('');
  const [newCardLabels, setNewCardLabels] = useState('');
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [showAddCard, setShowAddCard] = useState(false);

  const [, dropRef] = useDrop({
    accept: CARD_TYPE,
    drop: (item: { card: Card }) => {
      const card = item.card;
      const currentListId = typeof card.list === 'object' ? card.list._id : card.list;
      if (currentListId !== list._id) {
        dispatch(updateCard({ boardId, cardId: card._id, listId: list._id }));
      }
    },
  });

  const handleSaveTitle = () => {
    if (title.trim() && title !== list.title) {
      dispatch(updateList({ boardId, listId: list._id, title: title.trim() }));
    }
    setEditing(false);
  };

  const resetAddCardForm = () => {
    setNewCardTitle('');
    setNewCardDesc('');
    setNewCardDue('');
    setNewCardLabels('');
    setPendingFiles([]);
    setShowAddCard(false);
  };

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardTitle.trim()) return;
    const labels = newCardLabels.trim()
      ? newCardLabels.split(',').map((l) => l.trim()).filter(Boolean)
      : undefined;
    const dueDate = newCardDue ? new Date(newCardDue).toISOString() : undefined;
    const result = await dispatch(
      createCard({
        boardId,
        listId: list._id,
        title: newCardTitle.trim(),
        description: newCardDesc.trim() || undefined,
        dueDate,
        labels,
      })
    );
    if (createCard.fulfilled.match(result) && pendingFiles.length > 0) {
      for (const file of pendingFiles) {
        const { data } = await api.uploadFile(file);
        if (data) {
          await dispatch(
            addAttachment({
              boardId,
              cardId: result.payload._id,
              name: data.name,
              mimeType: data.mimeType,
              size: data.size,
              data: data.data,
            })
          );
        }
      }
    }
    resetAddCardForm();
  };

  const handleDeleteList = () => {
    if (window.confirm(`Delete list "${list.title}" and all its cards?`)) {
      dispatch(deleteList({ boardId, listId: list._id }));
    }
  };

  const sortedCards = [...listCards].sort((a, b) => a.order - b.order);

  return (
    <div
      ref={dropRef}
      className="flex h-fit w-72 shrink-0 flex-col rounded-xl bg-slate-200/80"
    >
      <div className="flex items-center justify-between gap-2 p-3">
        {editing ? (
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSaveTitle}
            onKeyDown={(e) => e.key === 'Enter' && handleSaveTitle()}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-800 focus:border-primary focus:outline-none"
            autoFocus
          />
        ) : (
          <>
            <button
              type="button"
              onClick={() => canEdit && setEditing(true)}
              className="flex-1 text-left font-semibold text-slate-800 hover:text-slate-600"
            >
              {list.title} {sortedCards.length}
            </button>
            {canEdit && (
              <div className="flex items-center gap-1">
                {canMoveLeft && (
                  <button
                    type="button"
                    onClick={onMoveLeft}
                    className="rounded p-1 text-slate-500 hover:bg-slate-300 hover:text-slate-800"
                    aria-label="Move list left"
                  >
                    ‹
                  </button>
                )}
                {canMoveRight && (
                  <button
                    type="button"
                    onClick={onMoveRight}
                    className="rounded p-1 text-slate-500 hover:bg-slate-300 hover:text-slate-800"
                    aria-label="Move list right"
                  >
                    ›
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleDeleteList}
                  className="rounded p-1 text-neutral hover:bg-danger-light hover:text-danger-dark"
                  aria-label="Delete list"
                >
                  ×
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <div className="flex flex-col gap-2 overflow-y-auto px-2 pb-2 min-h-[80px]">
        {sortedCards.map((card) => (
          <CardItem
            key={card._id}
            card={card}
            boardId={boardId}
            canEdit={canEdit}
          />
        ))}
        {canEdit && (
          <>
            {showAddCard ? (
              <form onSubmit={handleAddCard} className="space-y-2 rounded-lg border border-slate-300 bg-white p-3">
                <input
                  value={newCardTitle}
                  onChange={(e) => setNewCardTitle(e.target.value)}
                  placeholder="Card title *"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-sm text-slate-800 placeholder-slate-500 focus:border-primary focus:outline-none"
                  autoFocus
                  required
                />
                <textarea
                  value={newCardDesc}
                  onChange={(e) => setNewCardDesc(e.target.value)}
                  placeholder="Description"
                  rows={2}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-sm text-slate-800 placeholder-slate-500 focus:border-primary focus:outline-none resize-none"
                />
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Due date</label>
                  <input
                    type="date"
                    value={newCardDue}
                    onChange={(e) => setNewCardDue(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-sm text-slate-800 focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Labels (comma-separated)</label>
                  <input
                    value={newCardLabels}
                    onChange={(e) => setNewCardLabels(e.target.value)}
                    placeholder="e.g. bug, urgent"
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-sm text-slate-800 placeholder-slate-500 focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="border-t border-slate-200 pt-2">
                  <label className="mb-1 block text-xs font-medium text-slate-600">Attachments (optional)</label>
                  <FileDropZone
                    onFiles={(files) => setPendingFiles((prev) => [...prev, ...files])}
                    className="py-3"
                  />
                  {pendingFiles.length > 0 && (
                    <ul className="mt-1.5 space-y-1">
                      {pendingFiles.map((f, i) => (
                        <li key={i} className="flex items-center justify-between text-xs text-slate-600">
                          {f.name}
                          <button
                            type="button"
                            onClick={() => setPendingFiles((p) => p.filter((_, j) => j !== i))}
                            className="text-danger hover:underline"
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    className="rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-white hover:bg-primary-light"
                  >
                    Add card
                  </button>
                  <button
                    type="button"
                    onClick={resetAddCardForm}
                    className="rounded-lg bg-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowAddCard(true)}
                className="rounded-lg border border-dashed border-slate-400 bg-white/60 py-2.5 text-sm font-medium text-slate-600 hover:border-slate-500 hover:bg-white"
              >
                + Create
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
