"use client";

import { useDroppable } from "@dnd-kit/core";
import { verticalListSortingStrategy } from "@dnd-kit/sortable";

import { SortableContext } from "@/lib/dnd-sortable-context";

import { useBoardStore } from "@/store/board";

import { AddCardForm } from "./AddCardForm";
import { EditableTitle } from "./EditableTitle";
import { SortableCard } from "./SortableCard";

type ColumnProps = {
  columnId: string;
};

export function Column({ columnId }: ColumnProps) {
  const column = useBoardStore((s) => s.columns.find((c) => c.id === columnId));
  const { setNodeRef } = useDroppable({ id: columnId });

  if (!column) return null;

  return (
    <section
      data-testid={`column-${column.id}`}
      className="flex min-w-[min(100%,280px)] max-w-[320px] flex-1 flex-col rounded-xl border border-black/6 bg-[#f0f4f8]/90 p-3 shadow-sm"
    >
      <EditableTitle columnId={column.id} title={column.title} />
      <div
        ref={setNodeRef}
        data-testid={`column-drop-${column.id}`}
        className="flex min-h-[220px] flex-1 flex-col gap-2 rounded-lg bg-white/70 p-2"
      >
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          {column.cardIds.map((id) => (
            <SortableCard key={id} cardId={id} />
          ))}
        </SortableContext>
      </div>
      <AddCardForm columnId={column.id} />
    </section>
  );
}
