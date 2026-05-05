import { beforeEach, describe, expect, it } from "vitest";

import { useBoardStore } from "./board";

describe("useBoardStore", () => {
  beforeEach(() => {
    useBoardStore.getState().reset();
  });

  it("seeds columns and cards", () => {
    const { columns, cards } = useBoardStore.getState();
    expect(columns).toHaveLength(5);
    expect(columns[0].title).toBe("To Do");
    expect(Object.keys(cards).length).toBeGreaterThanOrEqual(6);
  });

  it("renameColumn updates title", () => {
    useBoardStore.getState().renameColumn("col-1", "Backlog");
    expect(useBoardStore.getState().columns[0].title).toBe("Backlog");
  });

  it("renameColumn trims and falls back to empty trim", () => {
    useBoardStore.getState().renameColumn("col-1", "   ");
    expect(useBoardStore.getState().columns[0].title).toBe("To Do");
  });

  it("updateCard changes title and details", () => {
    useBoardStore.getState().updateCard("card-1", "Updated title", "New body");
    const c = useBoardStore.getState().cards["card-1"];
    expect(c.title).toBe("Updated title");
    expect(c.details).toBe("New body");
  });

  it("updateCard ignores unknown card id", () => {
    const before = useBoardStore.getState().cards;
    useBoardStore.getState().updateCard("missing", "x", "y");
    expect(useBoardStore.getState().cards).toBe(before);
  });

  it("addCard appends to column", () => {
    const before = useBoardStore.getState().columns[0].cardIds.length;
    useBoardStore.getState().addCard("col-1", "New", "Body");
    const col = useBoardStore.getState().columns[0];
    expect(col.cardIds).toHaveLength(before + 1);
    const id = col.cardIds[col.cardIds.length - 1];
    expect(useBoardStore.getState().cards[id].title).toBe("New");
    expect(useBoardStore.getState().cards[id].details).toBe("Body");
  });

  it("deleteCard removes from map and columns", () => {
    useBoardStore.getState().deleteCard("card-1");
    expect(useBoardStore.getState().cards["card-1"]).toBeUndefined();
    expect(
      useBoardStore
        .getState()
        .columns.every((c) => !c.cardIds.includes("card-1")),
    ).toBe(true);
  });

  it("reorderFromDrag updates columns", () => {
    useBoardStore.getState().reorderFromDrag("card-1", "col-2");
    const c1 = useBoardStore.getState().columns.find((c) => c.id === "col-1");
    const c2 = useBoardStore.getState().columns.find((c) => c.id === "col-2");
    expect(c1?.cardIds.includes("card-1")).toBe(false);
    expect(c2?.cardIds.includes("card-1")).toBe(true);
  });
});
