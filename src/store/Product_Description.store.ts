import { create } from "zustand";

type WindowState = {
  isOpen: boolean;
  closeWindow: () => void;
  openWindow: () => void;
};

export const useProductDescriptionStore = create<WindowState>((set) => ({
  isOpen: false,
  closeWindow: () => set(() => ({ isOpen: false })),
  openWindow: () => set(() => ({ isOpen: true })),
}));
