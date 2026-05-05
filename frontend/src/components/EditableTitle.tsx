"use client";

import { useEffect, useRef, useState } from "react";

import { useBoardStore } from "@/store/board";

type EditableTitleProps = {
  columnId: string;
  title: string;
};

export function EditableTitle({ columnId, title }: EditableTitleProps) {
  const renameColumn = useBoardStore((s) => s.renameColumn);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);
  const saveRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const save = () => {
    renameColumn(columnId, value);
    setEditing(false);
  };

  const cancel = () => {
    setValue(title);
    setEditing(false);
  };

  if (editing) {
    return (
      <div
        data-board-drag-exclude=""
        className="mb-3 flex items-center gap-2"
      >
        <input
          ref={inputRef}
          aria-label="Column title"
          className="min-w-0 flex-1 rounded-md border border-[var(--blue-primary)] px-2 py-1.5 text-base font-semibold text-[var(--dark-navy)] outline-none focus:ring-2 focus:ring-[var(--blue-primary)]/40"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          onBlur={(e) => {
            const next = e.relatedTarget as Node | null;
            if (saveRef.current && next && saveRef.current.contains(next))
              return;
            cancel();
          }}
        />
        <button
          ref={saveRef}
          type="button"
          className="shrink-0 rounded-md bg-[var(--purple-secondary)] px-3 py-1.5 text-sm font-medium text-white hover:opacity-95"
          onMouseDown={(e) => e.preventDefault()}
          onClick={save}
        >
          Save
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      data-board-drag-exclude=""
      className="group mb-3 w-full rounded-md px-1 py-1 text-left text-lg font-semibold text-[var(--dark-navy)] outline-none ring-[var(--blue-primary)] hover:bg-black/[0.03] focus-visible:ring-2"
      onClick={() => {
        setValue(title);
        setEditing(true);
      }}
    >
      <span className="border-b-2 border-transparent group-hover:border-[var(--accent-yellow)]">
        {title}
      </span>
      <span className="ml-2 text-xs font-normal text-[var(--gray-text)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Click to rename
      </span>
    </button>
  );
}
