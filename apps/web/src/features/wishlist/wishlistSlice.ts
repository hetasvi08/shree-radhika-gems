import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type WishlistItem = {
  id: string;
  title: string;
  price: number;
  salePrice?: number;
  image: string;
  slug: string;
  category: string;
  origin: string;
  caratWeight: number;
};

const loadWishlistFromStorage = (): WishlistItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('wishlist');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveWishlistToStorage = (items: WishlistItem[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('wishlist', JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: loadWishlistFromStorage()
  },
  reducers: {
    toggleWishlist(state, action: PayloadAction<WishlistItem>) {
      const existingIndex = state.items.findIndex((item) => item.id === action.payload.id);
      if (existingIndex >= 0) {
        state.items.splice(existingIndex, 1);
      } else {
        state.items.push(action.payload);
      }
      saveWishlistToStorage(state.items);
    },
    removeFromWishlist(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveWishlistToStorage(state.items);
    },
    clearWishlist(state) {
      state.items = [];
      saveWishlistToStorage([]);
    },
    setWishlist(state, action: PayloadAction<WishlistItem[]>) {
      state.items = action.payload;
      saveWishlistToStorage(state.items);
    }
  }
});

export const { toggleWishlist, removeFromWishlist, clearWishlist, setWishlist } = wishlistSlice.actions;
export const wishlistReducer = wishlistSlice.reducer;
