import React from "react";
import logo from "../assets/burger.png";
import cart from "../assets/shopping-cart.png"

function Header() {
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
          <div className="cart-qty"><span className="cart-qty-num">5</span></div>
          <img className="header-cart-image" src={cart}></img>
          
        </div>
      </div>
    </div>
  );
}

export default Header;
