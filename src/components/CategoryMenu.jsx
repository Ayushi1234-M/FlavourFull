import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCategory } from '../redux/slices/CategorySlice';

function CategoryMenu({category}) {

  const dispatch = useDispatch();

  function handleCatSelection(i)
  {

    // console.log("category ",i);
    dispatch(setCategory(i));

  }

  const selectedCatValue = useSelector((state)=>state.category.category);

  return (
    <div>

        <h2>Find your meal</h2>

      

        <div className='category-menu'>
          {
            category.map((i)=>

              <button className=
              {i === selectedCatValue ? 'category-menu-list selected-menu' :'category-menu-list' }
              onClick={()=>handleCatSelection(i)}>{i}</button>
            )
            }
            
        </div>


      
    </div>
  )
}

export default CategoryMenu
