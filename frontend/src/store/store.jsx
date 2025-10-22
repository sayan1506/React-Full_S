import { configureStore } from '@reduxjs/toolkit'
import userSlice from "./reducers/userSlice"
import cartSlice from "./reducers/cartSlice"
import productSlice from "./reducers/productSLice"
export const store = configureStore({
  reducer: {
    userReducer: userSlice,
    productsReducer: productSlice,
    cartsReducer: cartSlice,
  },
});
