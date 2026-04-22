import { configureStore, createSlice } from '@reduxjs/toolkit';

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items.splice(action.payload, 1);
    }
  }
});

export const { addItem, removeItem } = inventorySlice.actions;
export const store = configureStore({
  reducer: { inventory: inventorySlice.reducer }
});