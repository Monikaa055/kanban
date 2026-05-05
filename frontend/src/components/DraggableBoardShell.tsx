"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

type DraggableBoardShellProps = {
  header: ReactNode;
  children: ReactNode;
};

function isBoardDragExcluded(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    Boolean(target.closest("[data-board-drag-exclude]"))
  );
}

export function DraggableBoardShell({
  header,
  children,
}: DraggableBoardShellProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const offsetRef = useRef(offset);

  useEffect(() => {
    offsetRef.current = offset;
  }, [offset]);

  const [isDragging, setIsDragging] = useState(false);
  const start = useRef({ px: 0, py: 0, ox: 0, oy: 0 });

  useLayoutEffect(() => {
    if (!isDragging) return;

    function move(e: PointerEvent) {
      const s = start.current;
      setOffset({
        x: s.ox + (e.clientX - s.px),
        y: s.oy + (e.clientY - s.py),
      });
    }

    function up() {
      setIsDragging(false);
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [isDragging]);

  function onShellPointerDownCapture(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    if (isBoardDragExcluded(e.target)) return;

    const o = offsetRef.current;
    start.current = {
      px: e.clientX,
      py: e.clientY,
      ox: o.x,
      oy: o.y,
    };
    setIsDragging(true);
  }

  return (
    <div
      className="mx-auto w-full max-w-[1600px] will-change-transform"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
      }}
    >
      <div
        className="touch-none cursor-grab select-none active:cursor-grabbing"
        onPointerDownCapture={onShellPointerDownCapture}
      >
        {header}
        {children}
      </div>
    </div>
  );
}
