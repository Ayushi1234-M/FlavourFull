import React from 'react'
import { useDispatch } from 'react-redux'
import { setSearch } from '../redux/slices/SearchSlice';

function Search() {

  const dis = useDispatch();

  function handleSearchInput(e)
  {
    // console.log("search -------- " + e.target.value);
    dis(setSearch(e.target.value));
  }
  return (
    <div className='search-component'>

        <input className='search-input-box' placeholder='Search here....'
        onChange={(e)=>handleSearchInput(e)}></input>
      
    </div>
  )
}

export default Search
