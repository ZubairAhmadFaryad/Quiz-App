import React, { use, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import FoodItems from "./Components/FoodItems";
import ErrorMessage from "./Components/ErrorMessage";
import "./App.css";
import Container from "./Components/Container";
import Foodinput from "./Components/Foodinput";

function App() {
  let [foodItems, setFoodItems] = useState(["Salad", "Meat", "Roti"]);

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let newFoodItem = event.target.value;
      event.target.value = "";
      let newItems = [...foodItems, newFoodItem];
      setFoodItems(newItems);
    }
  };

  return (
    <>
      <Container>
        <h1 className="food-heading">Healthy Food</h1>
        <ErrorMessage items={foodItems}></ErrorMessage>

        <Foodinput handleKeyDown={onKeyDown} />

        <FoodItems items={foodItems}></FoodItems>
      </Container>

      {/* <Container>
        <h4> Above is the list of healthy foods that we should eat.</h4>
      </Container> */}
    </>
  );
}

export default App;
