"use client";

import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import type { ComponentType, ReactNode } from "react";
import { useState } from "react";

import { useBoardStore } from "@/store/board";

import { Column } from "./Column";

/** React 19 JSX typings conflict with @dnd-kit DragOverlay children */
const DndDragOverlay = DragOverlay as unknown as ComponentType<{
  children?: ReactNode;
}>;

function DragPreview({ cardId }: { cardId: string }) {
  const card = useBoardStore((s) => s.cards[cardId]);
  if (!card) return null;
  return (
    <div
      data-board-drag-exclude=""
      className="rounded-lg border border-black/10 bg-white p-3 shadow-lg"
    >
      <p className="font-semibold text-[var(--dark-navy)]">{card.title}</p>
      <p className="mt-1 line-clamp-2 text-sm text-[var(--gray-text)]">
        {card.details}
      </p>
    </div>
  );
}

export function Board() {
  const columns = useBoardStore((s) => s.columns);
  const reorderFromDrag = useBoardStore((s) => s.reorderFromDrag);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const onDragStart = (e: DragStartEvent) => {
    setActiveId(String(e.active.id));
  };

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    reorderFromDrag(String(active.id), over ? String(over.id) : undefined);
    setActiveId(null);
  };

  const onDragCancel = () => setActiveId(null);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={onDragCancel}
    >
      <div
        className="flex w-full gap-4 overflow-x-auto pb-4"
        data-testid="board-columns"
      >
        {columns.map((c) => (
          <Column key={c.id} columnId={c.id} />
        ))}
      </div>
      <DndDragOverlay>
        {activeId ? <DragPreview cardId={activeId} /> : null}
      </DndDragOverlay>
    </DndContext>
  );
}
