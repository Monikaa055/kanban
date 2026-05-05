import { create } from "zustand";

import { applyDragEnd } from "@/lib/applyDragEnd";
import type { BoardColumn } from "@/lib/applyDragEnd";

export type Card = { id: string; title: string; details: string };

export type Column = BoardColumn;

const initialColumns: Column[] = [
  { id: "col-1", title: "To Do", cardIds: ["card-1", "card-2"] },
  { id: "col-2", title: "In Progress", cardIds: ["card-3"] },
  { id: "col-3", title: "Review", cardIds: ["card-4"] },
  { id: "col-4", title: "Blocked", cardIds: ["card-5"] },
  { id: "col-5", title: "Done", cardIds: ["card-6"] },
];

const initialCards: Record<string, Card> = {
  "card-1": {
    id: "card-1",
    title: "Design board layout",
    details: "Wireframe columns and card chrome with brand colors.",
  },
  "card-2": {
    id: "card-2",
    title: "Set up drag and drop",
    details: "Use @dnd-kit for accessible reordering across columns.",
  },
  "card-3": {
    id: "card-3",
    title: "Implement Zustand store",
    details: "Keep mutations small and unit-testable.",
  },
  "card-4": {
    id: "card-4",
    title: "Add Playwright smoke tests",
    details: "Cover add, delete, rename, and drag between columns.",
  },
  "card-5": {
    id: "card-5",
    title: "Waiting on API contract",
    details: "MVP has no backend; unblock when scope is clear.",
  },
  "card-6": {
    id: "card-6",
    title: "Ship MVP",
    details: "Polish spacing, focus states, and keyboard flow.",
  },
};

const INITIAL_CARD_COUNTER = 7;
let cardCounter = INITIAL_CARD_COUNTER;

export type BoardState = {
  columns: Column[];
  cards: Record<string, Card>;
  renameColumn: (columnId: string, title: string) => void;
  addCard: (columnId: string, title: string, details: string) => void;
  updateCard: (cardId: string, title: string, details: string) => void;
  deleteCard: (cardId: string) => void;
  reorderFromDrag: (activeId: string, overId: string | undefined) => void;
  /** For tests only */
  reset: () => void;
};

export const useBoardStore = create<BoardState>((set) => ({
  columns: initialColumns.map((c) => ({ ...c, cardIds: [...c.cardIds] })),
  cards: { ...initialCards },

  reset: () => {
    cardCounter = INITIAL_CARD_COUNTER;
    set({
      columns: initialColumns.map((c) => ({ ...c, cardIds: [...c.cardIds] })),
      cards: { ...initialCards },
    });
  },

  renameColumn: (columnId, title) =>
    set((s) => ({
      columns: s.columns.map((c) =>
        c.id === columnId ? { ...c, title: title.trim() || c.title } : c,
      ),
    })),

  addCard: (columnId, title, details) =>
    set((s) => {
      const id = `card-${cardCounter++}`;
      const col = s.columns.find((c) => c.id === columnId);
      if (!col) return s;
      return {
        cards: {
          ...s.cards,
          [id]: {
            id,
            title: title.trim() || "Untitled",
            details: details.trim(),
          },
        },
        columns: s.columns.map((c) =>
          c.id === columnId ? { ...c, cardIds: [...c.cardIds, id] } : c,
        ),
      };
    }),

  updateCard: (cardId, title, details) =>
    set((s) => {
      const existing = s.cards[cardId];
      if (!existing) return s;
      return {
        cards: {
          ...s.cards,
          [cardId]: {
            ...existing,
            title: title.trim() || "Untitled",
            details: details.trim(),
          },
        },
      };
    }),

  deleteCard: (cardId) =>
    set((s) => {
      const rest = { ...s.cards };
      delete rest[cardId];
      return {
        cards: rest,
        columns: s.columns.map((c) => ({
          ...c,
          cardIds: c.cardIds.filter((id) => id !== cardId),
        })),
      };
    }),

  reorderFromDrag: (activeId, overId) =>
    set((s) => {
      const next = applyDragEnd(s.columns, activeId, overId);
      if (!next) return s;
      return { columns: next };
    }),
}));
