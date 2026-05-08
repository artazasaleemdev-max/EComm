import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createAuthSlice } from "./slices/authSlice";
import { productSlice } from "./slices/productSlice"

const useStore = create(
  persist(
    (...a) => ({
      ...createAuthSlice(...a),
      ...productSlice(...a)
    }),
    {
      name: "user-data",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        registerUser: state.registerUser,
        loginUser: state.loginUser,
      }),
    },
  ),
);

export default useStore
