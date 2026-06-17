import React from "react";
import CartItem from "./CartItem";
import { useSelector } from "react-redux";

function Cart() {

  const cartItems = useSelector((state)=>state.cart.cart);
  
  const totalCartPrice = cartItems.reduce((acc, i)=>

    acc + i.qty * i.caloriesPerServing, 0

  )

  return (
    <div className="cartbox">
      <div className="cartheader">
        <h3 style={{textAlign:"center"}}>Your Cart</h3>
      </div>



      {cartItems.length>0 ?
        (cartItems.map((i)=>
        <CartItem data={i}></CartItem>))
        :
        (<h3>Nothing in your cart yet....</h3>)
      }



      


      <div className="cartfooter">
        <h4 style={{textAlign:"center"}}>Total price: Rs.{totalCartPrice? totalCartPrice : 0}</h4>

        <button className="cartcheckoutbutton">Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
