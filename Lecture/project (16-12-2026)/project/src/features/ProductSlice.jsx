import {createSlice} from "@reduxjs/toolkit"
import productsdata from "../Data/Productsdata"

const productSlice = createSlice({
  name : 'productsdata',
  initialState:{
    items : productsdata,
  },

  reducers:{
    setproduct(state , Action){
        state.items = Action.payload
    },

    addproduct(state , Action){
        state.items.push(Action.payload)
    },

    updateproduct(state  , Action){
      const index = state.items.find(item => item.id == Action.payload.id)
      if(index !== -1) state.items[index] == Action.payload
    },

    removeproduct(state , Action){
      state.items.filter(item => item.id !== Action.payload.id)
    }
  }
})

export const{setproduct , addproduct ,updateproduct ,removeproduct } = productSlice.actions
export const selectproducts = state => state.productsdata.items
export default productSlice;

