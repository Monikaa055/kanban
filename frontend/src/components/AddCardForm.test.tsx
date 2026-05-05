import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { useBoardStore } from "@/store/board";

import { AddCardForm } from "./AddCardForm";

describe("AddCardForm", () => {
  beforeEach(() => {
    useBoardStore.getState().reset();
  });

  afterEach(() => {
    cleanup();
  });

  it("adds a card when submitted", async () => {
    const user = userEvent.setup();
    render(<AddCardForm columnId="col-1" />);
    await user.click(screen.getByRole("button", { name: /add card/i }));
    await user.type(screen.getByPlaceholderText(/card title/i), "Task A");
    await user.type(screen.getByPlaceholderText(/optional details/i), "Desc");
    await user.click(screen.getByRole("button", { name: /^add card$/i }));
    const col = useBoardStore.getState().columns.find((c) => c.id === "col-1");
    const lastId = col?.cardIds[col!.cardIds.length - 1];
    expect(lastId).toBeDefined();
    expect(useBoardStore.getState().cards[lastId!].title).toBe("Task A");
    expect(useBoardStore.getState().cards[lastId!].details).toBe("Desc");
  });
});
