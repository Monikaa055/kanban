import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { useBoardStore } from "@/store/board";

import { EditableTitle } from "./EditableTitle";

describe("EditableTitle", () => {
  beforeEach(() => {
    useBoardStore.getState().reset();
  });

  afterEach(() => {
    cleanup();
  });

  it("saves on Enter", async () => {
    const user = userEvent.setup();
    render(<EditableTitle columnId="col-1" title="To Do" />);
    await user.click(screen.getByRole("button", { name: /to do/i }));
    const input = screen.getByRole("textbox", { name: /column title/i });
    await user.clear(input);
    await user.type(input, "Backlog{enter}");
    expect(useBoardStore.getState().columns[0].title).toBe("Backlog");
  });

  it("cancels on Escape", async () => {
    const user = userEvent.setup();
    render(<EditableTitle columnId="col-1" title="To Do" />);
    await user.click(screen.getByRole("button", { name: /to do/i }));
    const input = screen.getByRole("textbox", { name: /column title/i });
    await user.clear(input);
    await user.type(input, "X{escape}");
    expect(useBoardStore.getState().columns[0].title).toBe("To Do");
  });

  it("cancels on blur when focus moves away from Save", async () => {
    render(<EditableTitle columnId="col-1" title="To Do" />);
    fireEvent.click(screen.getByRole("button", { name: /to do/i }));
    const input = screen.getByRole("textbox", { name: /column title/i });
    fireEvent.change(input, { target: { value: "Ignored" } });
    fireEvent.blur(input, { relatedTarget: null });
    expect(useBoardStore.getState().columns[0].title).toBe("To Do");
  });

  it("saves when Save is clicked", async () => {
    const user = userEvent.setup();
    render(<EditableTitle columnId="col-1" title="To Do" />);
    await user.click(screen.getByRole("button", { name: /to do/i }));
    const input = screen.getByRole("textbox", { name: /column title/i });
    await user.clear(input);
    await user.type(input, "Ready");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(useBoardStore.getState().columns[0].title).toBe("Ready");
  });
});
