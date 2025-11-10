import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: {} // { [id]: { id, qty } }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const id = action.payload
      if (!state.items[id]) state.items[id] = { id, qty: 1 }
    },
    increase: (state, action) => {
      const id = action.payload
      if (state.items[id]) state.items[id].qty += 1
    },
    decrease: (state, action) => {
      const id = action.payload
      if (state.items[id]) {
        state.items[id].qty -= 1
        if (state.items[id].qty <= 0) delete state.items[id]
      }
    },
    removeItem: (state, action) => {
      const id = action.payload
      if (state.items[id]) delete state.items[id]
    },
    clear: (state) => {
      state.items = {}
    }
  }
})

export const { addItem, increase, decrease, removeItem, clear } = cartSlice.actions
export default cartSlice.reducer
