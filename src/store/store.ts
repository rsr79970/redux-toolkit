import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counter.slice";
import productsReducer from "./products.slice";
import cartReducer from "./cart.slice";

export const store = configureStore({
  reducer: {
    counterReducer,
    productsReducer,
    cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
