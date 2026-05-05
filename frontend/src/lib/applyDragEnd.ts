export type BoardColumn = { id: string; title: string; cardIds: string[] };

/**
 * Pure drag-end: move activeId relative to overId (card or column id).
 * Returns new columns or null if no change.
 */
export function applyDragEnd(
  columns: BoardColumn[],
  activeId: string,
  overId: string | undefined,
): BoardColumn[] | null {
  if (!overId || activeId === overId) return null;

  const activeCol = columns.find((c) => c.cardIds.includes(activeId));
  if (!activeCol) return null;

  const overAsColumn = columns.find((c) => c.id === overId);
  let overCol: BoardColumn;
  let overCardIndex: number | null;

  if (overAsColumn) {
    overCol = overAsColumn;
    overCardIndex = null;
  } else {
    const found = columns.find((c) => c.cardIds.includes(overId));
    if (!found) return null;
    overCol = found;
    overCardIndex = found.cardIds.indexOf(overId);
  }

  const next = columns.map((c) => ({ ...c, cardIds: [...c.cardIds] }));
  const source = next.find((c) => c.id === activeCol.id)!;
  const dest = next.find((c) => c.id === overCol.id)!;
  const fromIndex = source.cardIds.indexOf(activeId);

  if (activeCol.id === overCol.id) {
    const working = [...source.cardIds];
    working.splice(fromIndex, 1);
    let insertAt: number;
    if (overCardIndex === null) {
      insertAt = working.length;
    } else {
      const origTarget = overCardIndex;
      insertAt = fromIndex < origTarget ? origTarget - 1 : origTarget;
    }
    working.splice(insertAt, 0, activeId);
    source.cardIds = working;
    return next;
  }

  source.cardIds.splice(fromIndex, 1);
  const insertAt = overCardIndex === null ? dest.cardIds.length : overCardIndex;
  dest.cardIds.splice(insertAt, 0, activeId);
  return next;
}
