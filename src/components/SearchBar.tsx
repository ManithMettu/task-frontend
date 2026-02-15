import { useState } from 'react';
import { api } from '../api/client';
import type { Card } from '../types';
import { useAppDispatch } from '../store/hooks';
import { fetchCardDetail } from '../store/slices/boardSlice';

interface SearchBarProps {
  boardId: string;
}

export default function SearchBar({ boardId }: SearchBarProps) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Card[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();

  const search = async () => {
    if (!q.trim()) return;
    setLoading(true);
    const { data } = await api.get<{ cards: Card[] }>(
      `/search?q=${encodeURIComponent(q.trim())}&boardId=${boardId}`
    );
    setLoading(false);
    setResults(data?.cards || []);
    setOpen(true);
  };

  const openCard = (cardId: string) => {
    dispatch(fetchCardDetail({ boardId, cardId }));
    setOpen(false);
    setQ('');
    setResults([]);
  };

  return (
    <div className="relative">
      <div className="flex gap-2">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && search()}
          placeholder="Search cards..."
          className="w-48 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-800 placeholder-slate-500 focus:border-primary focus:outline-none sm:w-64"
        />
        <button
          type="button"
          onClick={search}
          disabled={loading}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {loading ? '…' : 'Search'}
        </button>
      </div>
      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-full z-50 mt-1 max-h-64 w-72 overflow-y-auto rounded-lg border border-slate-200 bg-white py-2 shadow-xl">
            {results.length === 0 ? (
              <p className="px-3 py-2 text-sm text-slate-600">No cards found.</p>
            ) : (
              results.map((card) => (
                <button
                  key={card._id}
                  type="button"
                  onClick={() => openCard(card._id)}
                  className="w-full px-3 py-2 text-left text-sm text-slate-800 hover:bg-slate-100"
                >
                  {card.title}
                </button>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
