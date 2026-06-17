import { createSlice } from "@reduxjs/toolkit";

//Slice has
//1- name of slice
//2- initial state of array 
//3- reducers - functions 

const CartSlice = createSlice({

    name:"Cart",
    initialState:{cart:[]},
    reducers:{
        addToCart:(state, action) =>{

            const existingItem = state.cart.find((i)=> i.id === action.payload.id );
            
            if(existingItem)
            {

                state.cart = state.cart.map((i)=>
                i.id===action.payload.id? {...i, qty:i.qty+1}:i)

            }
            else
            {
                state.cart.push({...action.payload, qty:1});
            }
            
        },
        removeFromCart:(state, action)=>{
            state.cart = state.cart.filter((i)=>
                i.id != action.payload.data.id
            )
        },
        increaseQty:(state, action)=>{

            state.cart = state.cart.map((i)=>i.id === action.payload.data.id ? {...i, qty: i.qty+1}:i);

        },
        decreaseQty:(state, action)=>{

            state.cart = state.cart.map((i)=>i.id === action.payload.data.id ? {...i, qty: i.qty-1}:i);

        },
        
    }

});

export const {addToCart, removeFromCart, increaseQty, decreaseQty} = CartSlice.actions;
export default CartSlice.reducer;