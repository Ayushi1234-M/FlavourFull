import React from 'react'
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/CartSlice';
import toast, { Toaster } from 'react-hot-toast';

function FoodCard({data}) {

    // console.log(data);

    const dispatch = useDispatch();

    function handleAddToCart(){

        toast.success(`Added ${data.name} ☑️`);

        dispatch(addToCart(data));

        

    }

  return (
    <div>

        <Toaster/>

        <div className='foodcardbox'>
            <div className='innerfoodcardbox'>
                <img className='foodcardimage' src={data.image}></img>

                <div className='foodcardname'>{data.name}</div>
                <div className='foodcardServings'>Servings: {data.servings}</div>
                <div className='foodcardprice'>Rs. {data.caloriesPerServing}</div>

                    <br></br>
                <div className='foodcardAdd'>
                    <button className='foodcardAddBtn' onClick={handleAddToCart}>Add to Cart</button>
                </div>

                {/* <div className='foodcardqtybuttons'>
                    <div className='foodcardBtns'>+</div> 
                    <div className='foodcardQty'>1</div> 
                    <div className='foodcardBtns'>-</div>
                </div> */}
            </div>
        </div>
      
    </div>
  )
}

export default FoodCard
