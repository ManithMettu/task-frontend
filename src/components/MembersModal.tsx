import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import {
  inviteMember,
  updateMemberRole,
  removeMember,
} from '../store/slices/boardSlice';
import type { BoardRole } from '../types';

interface MembersModalProps {
  boardId: string;
  isAdmin: boolean;
  onClose: () => void;
}

export default function MembersModal({ boardId, isAdmin, onClose }: MembersModalProps) {
  const dispatch = useAppDispatch();
  const { members } = useAppSelector((s) => s.board);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<BoardRole>('editor');
  const [inviteError, setInviteError] = useState('');

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setInviteError('');
    const result = await dispatch(inviteMember({ boardId, email, role }));
    if (inviteMember.rejected.match(result)) {
      setInviteError((result.payload as string) || 'Invite failed');
    } else {
      setEmail('');
    }
  };

  const handleRoleChange = (memberId: string, newRole: BoardRole) => {
    dispatch(updateMemberRole({ boardId, memberId, role: newRole }));
  };

  const handleRemove = (memberId: string, name: string) => {
    if (window.confirm(`Remove ${name} from the board?`)) {
      dispatch(removeMember({ boardId, memberId }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Board members</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        {isAdmin && (
          <form onSubmit={handleInvite} className="mb-4 flex flex-wrap gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="flex-1 min-w-[120px] rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-slate-800 placeholder-slate-500 focus:outline-none"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as BoardRole)}
              className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-slate-800 focus:outline-none"
            >
              <option value="viewer">Viewer</option>
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </select>
            <button
              type="submit"
              className="rounded bg-primary px-3 py-1.5 text-sm text-white hover:bg-primary-light"
            >
              Invite
            </button>
            {inviteError && (
              <p className="w-full text-sm text-danger">{inviteError}</p>
            )}
          </form>
        )}
        <ul className="space-y-2">
          {members.map((m) => (
            <li
              key={m._id}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-2"
            >
              <div>
                <span className="font-medium text-slate-800">
                  {typeof m.user === 'object' ? (m.user as any)?.name : ''}
                </span>
                <span className="ml-2 text-xs text-slate-600 capitalize">
                  {m.role}
                </span>
              </div>
              {isAdmin && (
                <div className="flex items-center gap-2">
                  <select
                    value={m.role}
                    onChange={(e) =>
                      handleRoleChange(m._id, e.target.value as BoardRole)
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="viewer">Viewer</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      handleRemove(
                        m._id,
                        typeof m.user === 'object' ? (m.user as any)?.name : 'User'
                      )
                    }
                    className="rounded p-1 text-neutral hover:bg-danger-light hover:text-danger-dark"
                    aria-label="Remove"
                  >
                    ×
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
