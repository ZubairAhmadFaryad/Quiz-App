import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import FoodItems from "./Components/FoodItems";
import ErrorMessage from "./Components/ErrorMessage";
import "./App.css";
import Container from "./Components/Container";

function App() {
  // let foodItems = [];
  let foodItems = ["Dal", "Meat", "Roti", "Vegetable", "Salad", "Milk", "Gee"];

  return (
    <>
      <Container>
        <h1 className="food-heading">Healthy Food</h1>
        <ErrorMessage items={foodItems}></ErrorMessage>
        <FoodItems items={foodItems}></FoodItems>
      </Container>

      <Container>
        <h4> Above is the list of healthy foods that we should eat.</h4>
      </Container>
    </>
  );
}

export default App;
