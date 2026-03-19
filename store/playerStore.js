import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const usePlayerStore = create(
  persist(
    (set) => ({
      name: "",
      email: "",
      position: "",

      setPlayer: (data) => set(data),

      resetPlayer: () =>
        set({
          name: "",
          email: "",
          position: "",
        }),
    }),
    {
      name: "player-storage",

      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);