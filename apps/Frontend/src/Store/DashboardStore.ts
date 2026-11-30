import Board from "@/Pages/Board";
import { create } from "zustand";

type Board = {
  id: string;
  title: string;
  organizationId: string;
};

type Store = {
  board: Board[];
  addBoard: (newBoard: Board) => void;
};

export const useDashboardStore = create<Store>()((set, get) => ({
  board: [],
  addBoard: (newBoard) =>
    set((state) => ({
      board: [...state.board, newBoard],
    })),
}));
