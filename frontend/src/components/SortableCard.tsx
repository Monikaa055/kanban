"use client";

import { useEffect, useRef, useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { useBoardStore } from "@/store/board";

type SortableCardProps = {
  cardId: string;
};

export function SortableCard({ cardId }: SortableCardProps) {
  const card = useBoardStore((s) => s.cards[cardId]);
  const deleteCard = useBoardStore((s) => s.deleteCard);
  const updateCard = useBoardStore((s) => s.updateCard);
  const [editing, setEditing] = useState(false);
  const [titleValue, setTitleValue] = useState("");
  const [detailsValue, setDetailsValue] = useState("");
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      titleInputRef.current?.focus();
    }
  }, [editing]);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: cardId });

  if (!card) return null;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const save = () => {
    updateCard(cardId, titleValue, detailsValue);
    setEditing(false);
  };

  const cancel = () => {
    setEditing(false);
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`card-${cardId}`}
      data-board-drag-exclude=""
      {...(editing ? {} : attributes)}
      {...(editing ? {} : listeners)}
      className={`group relative rounded-lg border border-black/8 bg-white p-3 shadow-sm outline-none ring-[var(--blue-primary)] focus-within:ring-2 ${
        editing ? "" : "touch-none"
      } ${
        editing
          ? "cursor-default"
          : "cursor-grab active:cursor-grabbing"
      } ${isDragging ? "z-10 opacity-60 shadow-md" : ""}`}
    >
      <div className="flex gap-2">
        {editing ? (
          <form
            className="min-w-0 flex-1 space-y-2"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <input
              ref={titleInputRef}
              aria-label="Card title"
              className="w-full rounded border border-black/15 px-2 py-1 text-sm font-semibold text-[var(--dark-navy)] outline-none focus:border-[var(--blue-primary)]"
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") cancel();
              }}
            />
            <textarea
              aria-label="Card details"
              className="min-h-[72px] w-full resize-y rounded border border-black/15 px-2 py-1 text-sm text-[var(--gray-text)] outline-none focus:border-[var(--blue-primary)]"
              value={detailsValue}
              onChange={(e) => setDetailsValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") cancel();
              }}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                className="rounded px-2 py-1 text-xs text-[var(--gray-text)] hover:bg-black/5"
                onClick={cancel}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded bg-[var(--purple-secondary)] px-3 py-1 text-xs font-medium text-white hover:opacity-95"
              >
                Save
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="min-w-0 flex-1 select-none">
              <h3 className="font-semibold text-[var(--dark-navy)]">
                {card.title}
              </h3>
              <p className="mt-1 line-clamp-3 text-sm text-[var(--gray-text)] focus:line-clamp-none">
                {card.details}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
              <button
                type="button"
                data-testid={`card-edit-${cardId}`}
                className="rounded p-1 text-[var(--gray-text)] hover:bg-[var(--blue-primary)]/10 hover:text-[var(--blue-primary)]"
                aria-label={`Edit ${card.title}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  setTitleValue(card.title);
                  setDetailsValue(card.details);
                  setEditing(true);
                }}
              >
                <span className="sr-only">Edit</span>
                <span aria-hidden className="text-xs font-semibold">
                  Edit
                </span>
              </button>
              <button
                type="button"
                className="rounded p-1 text-[var(--gray-text)] hover:bg-red-50 hover:text-red-700 focus-visible:opacity-100"
                aria-label={`Delete ${card.title}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => deleteCard(cardId)}
              >
                <span className="sr-only">Delete</span>
                <span aria-hidden className="text-lg leading-none">
                  x
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
