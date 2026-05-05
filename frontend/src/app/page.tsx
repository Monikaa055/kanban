"use client";

import dynamic from "next/dynamic";

import { DraggableBoardShell } from "@/components/DraggableBoardShell";

const Board = dynamic(
  () => import("@/components/Board").then((m) => ({ default: m.Board })),
  { ssr: false, loading: () => <div className="min-h-[320px]" aria-busy /> },
);

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col overflow-auto px-4 py-8 sm:px-8">
      <DraggableBoardShell
        header={
          <header className="mb-8 w-full">
            <p className="text-sm font-medium uppercase tracking-widest text-[var(--gray-text)]">
              Project board
            </p>
            <div className="mt-1 h-1 w-24 rounded-full bg-[var(--accent-yellow)]" />
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--dark-navy)] sm:text-4xl">
              Kanban
            </h1>
            <p className="mt-2 max-w-2xl text-base text-[var(--gray-text)]">
              One board, five columns. Drag cards, rename columns, and keep
              scope tight. Drag empty areas or this header to move the board.
            </p>
          </header>
        }
      >
        <main className="w-full flex-1">
          <Board />
        </main>
      </DraggableBoardShell>
    </div>
  );
}
