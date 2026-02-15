import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import type { Card } from '../types';
import { useAppDispatch } from '../store/hooks';
import { fetchCardDetail } from '../store/slices/boardSlice';

const CARD_TYPE = 'card';

interface CardItemProps {
  card: Card;
  boardId: string;
  canEdit: boolean;
}

export default function CardItem({ card, boardId, canEdit }: CardItemProps) {
  const dispatch = useAppDispatch();
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: CARD_TYPE,
    item: () => ({ card }),
    canDrag: canEdit,
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  const [, drop] = useDrop({
    accept: CARD_TYPE,
  });

  drag(drop(ref));

  const openDetail = () => {
    dispatch(fetchCardDetail({ boardId, cardId: card._id }));
  };

  const due = card.dueDate ? new Date(card.dueDate) : null;
  const isOverdue = due && due < new Date() && due.toDateString() !== new Date().toDateString();
  const taskId = `TSK-${card._id.slice(-6).toUpperCase()}`;
  const creator = typeof card.createdBy === 'object' ? card.createdBy : null;
  const creatorName = (creator as { name?: string })?.name || '';
  const creatorInitial = creatorName ? creatorName.charAt(0).toUpperCase() : '?';

  return (
    <div
      ref={ref}
      onClick={openDetail}
      className={`cursor-pointer rounded-lg border-2 border-transparent bg-white p-3 shadow-sm transition hover:border-primary-light hover:shadow-md ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <p className="font-medium text-slate-800">{card.title}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-xs text-neutral">{taskId}</span>
        {due && (
          <span
            className={`flex items-center gap-1 rounded px-1.5 py-0.5 text-xs ${
              isOverdue ? 'bg-danger-light text-danger-dark' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {due.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }).toUpperCase()}
          </span>
        )}
      </div>
      {card.labels?.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {card.labels.map((l) => (
            <span
              key={l}
              className="rounded bg-primary-50 px-1.5 py-0.5 text-xs text-primary-dark"
            >
              {l}
            </span>
          ))}
        </div>
      )}
      <div className="mt-2 flex items-center justify-between">
        {creatorName && (
          <div
            className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral text-xs font-medium text-white"
            title={creatorName}
          >
            {creatorInitial}
          </div>
        )}
      </div>
    </div>
  );
}
