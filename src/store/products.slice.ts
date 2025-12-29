import { createSlice, type Dispatch } from "@reduxjs/toolkit";
import type { RootState } from "./store";

export interface IProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
  description: string;
}

interface ProductState {
  entities: IProduct[];
  isLoading: boolean;
  error: string | null;
  lastFetch: string | null;
}

const initialState: ProductState = {
  entities: [],
  isLoading: false,
  error: null,
  lastFetch: null,
};

export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    productsRequested: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    productsReceived: (state, action) => {
      state.entities = action.payload;
      state.isLoading = false;
      state.lastFetch = new Date().toISOString();
    },
    productFailed: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const { reducer: productsReducer, actions } = productSlice;
const { productFailed, productsReceived, productsRequested } = actions;

export const loadProductsList =
  () => async (dispatch: Dispatch, getState: () => RootState) => {
    const { lastFetch } = getState().productsReducer;

    const isOutDated = lastFetch
      ? (new Date().getTime() - new Date(lastFetch).getTime()) / 1000 / 60 > 10
      : true;

    if (isOutDated) {
      dispatch(productsRequested());
      try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        dispatch(productsReceived(data.products));
      } catch (error) {
        dispatch(
          productFailed(
            error instanceof Error ? error.message : "Unknown error"
          )
        );
      }
    }
  };

export const getProductsEntities = (state: RootState) =>
  state.productsReducer.entities;

export const getProductsLoading = (state: RootState) =>
  state.productsReducer.isLoading;

export default productsReducer;
