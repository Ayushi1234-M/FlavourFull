import React, { useEffect, useState } from "react";
import FoodCard from "./FoodCard";
import CategoryMenu from "./CategoryMenu";
import { useSelector } from "react-redux";

function FoodItems() {
  const[category, setCategory]=useState([]);
  const [foodData, setFoodData] = useState([]);
  const[categoryFoodData, setCategoryFoodData]=useState([]);

  const[selectedFoodCat, setSelectedFoodCat]=useState("All");

  const categorySelected = useSelector((state)=>state.category.category);
  // console.log("categorySelected.........." + categorySelected);
  // setSelectedFoodCat(categorySelected);


  const searchValue = useSelector((state)=>state.search.search);

  async function getData(categorySelected) {

    // console.log("category ------- in main page", selectedFoodCat);

    const url = "https://dummyjson.com/recipes";
    const data = await fetch(url);
    const jsonData = await data.json();
    //console.log(jsonData.recipes);

    const items = jsonData.recipes;

    const mealType = items.flatMap((i)=>i.mealType);

    const uniqueMealCat = ['All', ...new Set(mealType)];

    // console.log(uniqueMealCat);

    setCategory(uniqueMealCat);

    setFoodData(jsonData.recipes);

    let filteredData=items;

    if(categorySelected==='All')
    {
    setCategoryFoodData(items);
    }
    else
    {
      filteredData = filteredData.filter((i)=>
        i.mealType.includes(categorySelected)
      )
    }

    const q = (searchValue || '').trim().toLowerCase();

    if(q)
    {
      filteredData = filteredData.filter((i)=>
        i.name.toLowerCase().includes(q)
      )
    }

    setCategoryFoodData(filteredData);

  }

  useEffect(() => {
    setSelectedFoodCat(categorySelected);
    getData(categorySelected);
  }, [categorySelected, searchValue]);

  const[selectedCategory, setSelectedCategory]=useState();
  //finish category selection


  return (  
    <div>

      <CategoryMenu category={category}></CategoryMenu>


    { categoryFoodData.length?(  <div className="foodcartcontainer">
        {categoryFoodData.map((i) => (
          <FoodCard key={i.id} data={i}></FoodCard>
        ))}
      </div>) : (
        <h3>Sorry! No items found from your selected category and search.</h3>
      )}
    </div>
  );
}

export default FoodItems;
