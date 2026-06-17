import React, { useState } from "react";
import logo from "../assets/burger.png";
import cart from "../assets/shopping-cart.png"
import { useSelector } from "react-redux";

function Header({toggleCart}) {

  const itemsInCart = useSelector((state)=>state.cart.cart);

  const qtyInCart = itemsInCart.reduce((acc, i)=>
      acc + i.qty
  ,0)

  console.log("qtyInCart ->>> " , qtyInCart);

  
  return (
    <div className="header-component">
      <div className="header-section">
        <div className="header-logo">
          <img className="header-flavorfull-logo" src={logo}></img>
        </div>
        <div className="header-brand-name">
            <h1>FlavourFull</h1>
        </div>
        <div className="header-cart">
          <div className="cart-qty"><span className="cart-qty-num">{qtyInCart}</span></div>
          <img className="header-cart-image" src={cart} 
          onClick={toggleCart} style={{cursor:"pointer"}}></img>
          
        </div>
      </div>
    </div>
  );
}

export default Header;
