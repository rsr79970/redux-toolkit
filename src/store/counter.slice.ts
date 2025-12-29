import { createSlice, type Dispatch } from "@reduxjs/toolkit";
import type { RootState } from "./store";

export interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state, action: { payload: number }) => {
      state.value += action.payload;
    },
    decrement: (state, action: { payload: number }) => {
      state.value -= action.payload;
    },
  },
});

export const { reducer: counterReducer, actions } = counterSlice;
export const { increment, decrement } = actions;

export const getCounterValue = (state: RootState) => state.counterReducer.value;

export const incrementBy = (value: number) => (dispatch: Dispatch) => {
  dispatch(increment(value));
};

export const decrementBy = (value: number) => (dispatch: Dispatch) => {
  dispatch(decrement(value));
};

export default counterReducer;
