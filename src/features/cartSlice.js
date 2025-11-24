import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [] // each: { id, name, price, thumbnail, quantity }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const found = state.items.find(i => i.id === product.id);
      if (!found) {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    increase: (state, action) => {
      const id = action.payload;
      const it = state.items.find(i => i.id === id);
      if (it) it.quantity += 1;
    },
    decrease: (state, action) => {
      const id = action.payload;
      const it = state.items.find(i => i.id === id);
      if (it) {
        it.quantity -= 1;
        if (it.quantity <= 0) {
          state.items = state.items.filter(x => x.id !== id);
        }
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    clearCart: state => {
      state.items = [];
    }
  }
});

export const { addToCart, increase, decrease, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
