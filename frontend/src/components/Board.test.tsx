import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { useBoardStore } from "@/store/board";

import { Board } from "./Board";

describe("Board", () => {
  beforeEach(() => {
    useBoardStore.getState().reset();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders five columns and seeded cards", () => {
    render(<Board />);
    expect(screen.getByTestId("board-columns")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-1")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-5")).toBeInTheDocument();
    expect(screen.getByText("Design board layout")).toBeInTheDocument();
  });
});
