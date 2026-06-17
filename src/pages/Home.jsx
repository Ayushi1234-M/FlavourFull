import React, { useState } from "react";
import Header from "../components/Header";
import Search from "../components/Search";
import CategoryMenu from "../components/CategoryMenu";
import FoodItems from "../components/FoodItems";
import Cart from "../components/Cart";

function Home() {
  const [isCartClicked, setIsCartClicked] = useState(false);

  function toggleCart() {
    setIsCartClicked(!isCartClicked);
  }

  return (
    <div>
      <Header toggleCart={toggleCart}></Header>

      <Search></Search>

      
      
      <div className="homecomponent">
        <div className="cartRem">
          <FoodItems></FoodItems>
        </div>

        {isCartClicked && (
          <div className="cartToggle">
            <Cart></Cart>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
