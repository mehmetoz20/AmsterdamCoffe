// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import cardsReducer from "./cardsSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    cards: cardsReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});
