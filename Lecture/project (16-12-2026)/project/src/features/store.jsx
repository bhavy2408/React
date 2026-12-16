import {configureStore} from "@reduxjs/toolkit"
import productReducer from "./ProductSlice"
import products from "../Data/Productsdata";

const store = configureStore({

  reducer:{
    products : productReducer
  }
})

export default store