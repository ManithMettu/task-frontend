import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  updateCard,
  deleteCard,
  addComment,
  addAttachment,
} from '../store/slices/boardSlice';
import FileDropZone from './FileDropZone';
import { api } from '../api/client';

interface CardModalProps {
  boardId: string;
  onClose: () => void;
}

export default function CardModal({ boardId, onClose }: CardModalProps) {
  const dispatch = useAppDispatch();
  const { cardDetail } = useAppSelector((s) => s.board);
  const { board } = useAppSelector((s) => s.board);
  const canEdit = board?.role === 'admin' || board?.role === 'editor';
  const [comment, setComment] = useState('');
  const [editingDesc, setEditingDesc] = useState(false);
  const [desc, setDesc] = useState('');

  if (!cardDetail?.card) return null;

  const card = cardDetail.card;

  const handleSaveDesc = () => {
    if (desc !== card.description) {
      dispatch(updateCard({ boardId, cardId: card._id, description: desc }));
    }
    setEditingDesc(false);
  };

  const handleFilesDropped = async (files: File[]) => {
    for (const file of files) {
      const { data } = await api.uploadFile(file);
      if (data) {
        await dispatch(
          addAttachment({ 
            boardId, 
            cardId: card._id, 
            name: data.name, 
            mimeType: data.mimeType,
            size: data.size,
            data: data.data
          })
        );
      }
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    await dispatch(addComment({ boardId, cardId: card._id, text: comment.trim() }));
    setComment('');
  };

  const handleDelete = () => {
    if (window.confirm('Delete this card?')) {
      dispatch(deleteCard({ boardId, cardId: card._id }));
      onClose();
    }
  };

  const due = card.dueDate ? new Date(card.dueDate) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border-2 border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-start justify-between border-b border-slate-200 bg-white p-4">
          <h2 className="text-lg font-semibold text-slate-800">{card.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="space-y-4 p-4">
          {card.labels?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {card.labels.map((l) => (
                <span
                  key={l}
                  className="rounded bg-slate-100 px-2 py-0.5 text-sm text-slate-700"
                >
                  {l}
                </span>
              ))}
            </div>
          )}
          {due && (
            <p className="text-sm text-slate-600">
              Due: {due.toLocaleDateString()}
            </p>
          )}
          <div>
            <h3 className="mb-1 text-sm font-medium text-slate-600">Description</h3>
            {editingDesc ? (
              <div>
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  onBlur={handleSaveDesc}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-slate-800 focus:border-primary focus:outline-none"
                  rows={3}
                />
                <button
                  type="button"
                  onClick={handleSaveDesc}
                  className="mt-1 rounded bg-primary px-2 py-1 text-sm text-white hover:bg-primary-light"
                >
                  Save
                </button>
              </div>
            ) : (
              <p
                className="cursor-pointer text-slate-700 empty:italic empty:text-slate-500"
                onClick={() => canEdit && (setEditingDesc(true), setDesc(card.description || ''))}
              >
                {card.description || (canEdit ? 'Add description...' : '—')}
              </p>
            )}
          </div>
          <div>
            <h3 className="mb-1 text-sm font-medium text-slate-600">Attachments</h3>
            {card.attachments?.length > 0 && (
              <ul className="mb-2 space-y-1">
                {card.attachments.map((a, index) => {
                  // Create a data URL from Base64
                  const dataUrl = `data:${a.mimeType};base64,${a.data}`;
                  const sizeInKB = (a.size / 1024).toFixed(2);
                  
                  return (
                    <li key={index} className="flex items-center justify-between rounded bg-slate-50 p-2">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-600">📎</span>
                        <div>
                          <a
                            href={dataUrl}
                            download={a.name}
                            className="text-secondary hover:underline"
                          >
                            {a.name}
                          </a>
                          <p className="text-xs text-slate-500">{sizeInKB} KB</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            {canEdit && (
              <FileDropZone
                onFiles={handleFilesDropped}
                className="py-3"
              >
                <div className="px-4 py-3 text-center text-sm text-slate-600">
                  Drag and drop files here, or click to select
                </div>
              </FileDropZone>
            )}
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium text-slate-600">Comments</h3>
            <form onSubmit={handleAddComment} className="mb-3">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a comment..."
                className="mb-2 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-slate-800 placeholder-slate-500 focus:border-primary focus:outline-none"
                rows={2}
              />
              <button
                type="submit"
                className="rounded bg-primary px-3 py-1 text-sm text-white hover:bg-primary-light"
              >
                Comment
              </button>
            </form>
            <ul className="space-y-2">
              {cardDetail.comments.map((c) => (
                <li
                  key={c._id}
                  className="rounded-lg bg-slate-100 p-2 text-sm text-slate-700"
                >
                  <span className="font-medium text-slate-800">
                    {typeof c.user === 'object' ? c.user?.name : ''}:
                  </span>{' '}
                  {c.text}
                  <span className="ml-2 text-xs text-slate-500">
                    {new Date(c.createdAt).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium text-slate-600">Activity</h3>
            <ul className="space-y-1 text-sm text-slate-600">
              {cardDetail.activities.map((a) => (
                <li key={a._id}>
                  {typeof a.user === 'object' ? a.user?.name : ''} {a.action}
                  {a.details && ` — ${a.details}`}{' '}
                  <span className="text-xs text-slate-500">
                    {new Date(a.createdAt).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {canEdit && (
            <button
              type="button"
              onClick={handleDelete}
              className="rounded bg-danger-light px-3 py-1 text-sm text-danger-dark hover:bg-danger"
            >
              Delete card
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
