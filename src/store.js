import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useOrderStore = create(
  persist(
    (set, get) => ({
      selectedOrders: [],

      addOrder: (order) => {
        const exists = get().selectedOrders.some((item) => item.id === order.id);
        if (!exists) {
          set((state) => ({
            selectedOrders: [...state.selectedOrders, order],
          }));
        }
      },

      removeOrder: (id) => {
        set((state) => ({
          selectedOrders: state.selectedOrders.filter((item) => item.id !== id),
        }));
      },

      clearOrders: () => {
        set({ selectedOrders: [] });
      },
    }),
    {
      name: 'freelance-selected-orders',
    }
  )
);
