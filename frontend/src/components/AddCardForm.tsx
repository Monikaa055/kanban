"use client";

import { useState } from "react";

import { useBoardStore } from "@/store/board";

type AddCardFormProps = {
  columnId: string;
};

export function AddCardForm({ columnId }: AddCardFormProps) {
  const addCard = useBoardStore((s) => s.addCard);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const submit = () => {
    addCard(columnId, title, details);
    setTitle("");
    setDetails("");
    setOpen(false);
  };

  const cancel = () => {
    setTitle("");
    setDetails("");
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        type="button"
        data-board-drag-exclude=""
        className="mt-3 w-full rounded-md border border-dashed border-[var(--blue-primary)]/40 bg-white/40 py-2 text-sm font-medium text-[var(--blue-primary)] hover:bg-white/80"
        onClick={() => setOpen(true)}
      >
        + Add card
      </button>
    );
  }

  return (
    <form
      data-board-drag-exclude=""
      className="mt-3 flex flex-col gap-2 rounded-md border border-[var(--blue-primary)]/30 bg-white p-3 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <label className="text-xs font-medium uppercase tracking-wide text-[var(--gray-text)]">
        Title
        <input
          className="mt-1 w-full rounded border border-black/10 px-2 py-1.5 text-sm text-[var(--dark-navy)] outline-none focus:border-[var(--blue-primary)]"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Card title"
          autoFocus
        />
      </label>
      <label className="text-xs font-medium uppercase tracking-wide text-[var(--gray-text)]">
        Details
        <textarea
          className="mt-1 min-h-[72px] w-full resize-y rounded border border-black/10 px-2 py-1.5 text-sm text-[var(--dark-navy)] outline-none focus:border-[var(--blue-primary)]"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Optional details"
        />
      </label>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          className="rounded-md px-3 py-1.5 text-sm text-[var(--gray-text)] hover:bg-black/5"
          onClick={cancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-md bg-[var(--purple-secondary)] px-3 py-1.5 text-sm font-medium text-white hover:opacity-95"
        >
          Add card
        </button>
      </div>
    </form>
  );
}
