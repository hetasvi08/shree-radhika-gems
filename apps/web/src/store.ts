import { configureStore } from '@reduxjs/toolkit';
import { cartReducer } from './features/cart/cartSlice';
import { wishlistReducer } from './features/wishlist/wishlistSlice';
import { authReducer } from './features/auth/authSlice';
import { ordersReducer } from './features/orders/ordersSlice';
import adminProductReducer from './features/admin/adminProductSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    orders: ordersReducer,
    adminProducts: adminProductReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
