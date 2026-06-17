import React from 'react'
import { useDispatch } from 'react-redux'
import { decreaseQty, increaseQty, removeFromCart } from '../redux/slices/CartSlice';

function CartItem({data}) {

  const dispatch = useDispatch();

  function handleRemoveItem()
  {
    // console.log("delete" + data.id);
    dispatch(removeFromCart({data}));
  }

  function handleIncQty(){

    dispatch(increaseQty({data}));

  }

  function handleDecQty()
  {
    dispatch(decreaseQty({data}));

  }

  return (
    <div>

        <div className="innercartbox">
        <div className="innercartboxpart1">
          <img
            className="cartfoodimage"
            src={data.image}
          ></img>
        </div>

        <div className="innnercartboxpart2">

        <div className="cartfoodname">{data.name}</div>
        <div className="foodcardprice">Rs. {data.caloriesPerServing}</div>

        <br></br>
        <div className="foodcardAdd">
          <div className="foodcardqtybuttons">
            <div className="foodcardBtns" onClick={ data.qty>1? handleDecQty : handleRemoveItem}>-</div>
                        <div className="foodcardQty">{data.qty}</div>
            <div className="foodcardBtns" onClick={handleIncQty}>+</div>

            
          </div>
          <div style={{cursor:"pointer"}} onClick={handleRemoveItem}>🗑️</div>
        </div>

        </div>


      </div>
      
    </div>
  )
}

export default CartItem
