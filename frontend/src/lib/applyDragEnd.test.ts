import { describe, expect, it } from "vitest";

import { applyDragEnd, type BoardColumn } from "./applyDragEnd";

const baseColumns: BoardColumn[] = [
  { id: "c1", title: "A", cardIds: ["a", "b", "c"] },
  { id: "c2", title: "B", cardIds: ["d"] },
  { id: "c3", title: "Empty", cardIds: [] },
];

describe("applyDragEnd", () => {
  it("returns null when over is undefined", () => {
    expect(applyDragEnd(baseColumns, "a", undefined)).toBeNull();
  });

  it("returns null when active equals over", () => {
    expect(applyDragEnd(baseColumns, "a", "a")).toBeNull();
  });

  it("reorders within the same column (move down)", () => {
    const next = applyDragEnd(baseColumns, "a", "c");
    expect(next?.find((c) => c.id === "c1")?.cardIds).toEqual(["b", "a", "c"]);
  });

  it("reorders within the same column (move up)", () => {
    const next = applyDragEnd(baseColumns, "c", "a");
    expect(next?.find((c) => c.id === "c1")?.cardIds).toEqual(["c", "a", "b"]);
  });

  it("moves to end of same column when over is column id", () => {
    const next = applyDragEnd(baseColumns, "a", "c1");
    expect(next?.find((c) => c.id === "c1")?.cardIds).toEqual(["b", "c", "a"]);
  });

  it("moves card to another column before target card", () => {
    const next = applyDragEnd(baseColumns, "a", "d");
    expect(next?.find((c) => c.id === "c1")?.cardIds).toEqual(["b", "c"]);
    expect(next?.find((c) => c.id === "c2")?.cardIds).toEqual(["a", "d"]);
  });

  it("appends to empty column when over is column id", () => {
    const next = applyDragEnd(baseColumns, "a", "c3");
    expect(next?.find((c) => c.id === "c1")?.cardIds).toEqual(["b", "c"]);
    expect(next?.find((c) => c.id === "c3")?.cardIds).toEqual(["a"]);
  });

  it("returns null for unknown active id", () => {
    expect(applyDragEnd(baseColumns, "x", "a")).toBeNull();
  });

  it("returns null for unknown over id", () => {
    expect(applyDragEnd(baseColumns, "a", "x")).toBeNull();
  });
});
