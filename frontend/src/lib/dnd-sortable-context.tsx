"use client";

import {
  SortableContext as RawSortableContext,
  type SortableContextProps,
} from "@dnd-kit/sortable";
import type { FC } from "react";

/** @dnd-kit + React 19 JSX return type compatibility */
export const SortableContext =
  RawSortableContext as unknown as FC<SortableContextProps>;
