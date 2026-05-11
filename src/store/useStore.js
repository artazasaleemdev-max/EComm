import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createAuthSlice } from "./slices/authSlice";
import { productSlice } from "./slices/productSlice"
import { cartSlice } from "./slices/cartSlice";

const useStore = create(
  persist(
    (...a) => ({
      ...createAuthSlice(...a),
      ...productSlice(...a),
      ...cartSlice(...a)
    }),
    {
      name: "user-data",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        registerUser: state.registerUser,
        loginUser: state.loginUser,
        cart: state.cart,
      }),
    },
  ),
);

export default useStore
