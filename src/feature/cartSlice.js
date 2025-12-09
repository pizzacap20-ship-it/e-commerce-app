import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      // check if item is already in the cart
      const itemIndex = state.findIndex(
        (item) => item.id === action.payload.id
      );

      if (itemIndex >= 0) {
        // if item exists in the cart, increment the amount
        state[itemIndex].amount += 1;
      } else {
        // if item not exist in the cart, add it with amount: 1
        const newProduct = { ...action.payload, amount: 1 };
        console.log(newProduct);
        state.push(newProduct);
      }
    },
  },
});

export default cartSlice.reducer;
export const { addToCart } = cartSlice.actions;
