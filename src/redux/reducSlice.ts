import { createSlice } from "@reduxjs/toolkit";

export interface CounterState {
  time: number;
  isGameOver: boolean;
  score: number;
  winner: boolean;
  scroetotal: number;
}

const initialState: CounterState = {
  time: 400,
  isGameOver: false,
  winner: false,
  score: 0,
  scroetotal: 0,
};
export const marioSlice = createSlice({
  name: "marioSlice",
  initialState,
  reducers: {
    gameOver: (state) => {
      if (state.time > 0) {
        state.time = state.time - 1;
      } else {
        state.isGameOver = true;
      }
    },
    winner: (state) => {
      state.winner = true;
    },
    resetTimer: (state) => {
      state.time = 400;
      state.isGameOver = false;
    },
    scroeTotal: (state, action) => {
      state.score += action.payload || 1;
      state.scroetotal += (action.payload || 1) * 100;
    },
    resetAll: (state) => {
      state.time = 400;
      state.score = 0;
      state.isGameOver = false;
      state.winner = false;
    },
  },
});

export const { gameOver, resetTimer, scroeTotal, resetAll } =
  marioSlice.actions;

export default marioSlice.reducer;
