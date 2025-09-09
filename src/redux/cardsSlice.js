import { createSlice } from "@reduxjs/toolkit";

const cardsSlice = createSlice({
  name: "cards",
  initialState: { list: [] },
  reducers: {
    setCards: (state, action) => {
      state.list = Array.isArray(action.payload) ? action.payload : [];
    },
    addCard: (state, action) => {
      state.list.push({
        id: action.payload.id ?? null,
        name: action.payload.name,
        number: String(action.payload.number),
        expiry: action.payload.expiry,
        cvc: String(action.payload.cvc),
        amount: String(action.payload.amount ?? ""),
      });
    },
    removeCard: (state, action) => {
      state.list = state.list.filter((c) => String(c.id) !== String(action.payload));
    },
    clearCards: (state) => {
      state.list = [];
    },
  },
});

export const { setCards, addCard, removeCard, clearCards } = cardsSlice.actions;
export default cardsSlice.reducer;
