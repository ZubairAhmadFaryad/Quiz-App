// import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  let foodItems = ["Dal", "Roti", "Vegetable", "Salad", "Milk", "Gee"];

  return (
    <>
      <h1>Healthy Food</h1>;
      <ul class="list-group">
        {foodItems.map((Item) => (
          <li key={Item} className="list-group-item">
            {Item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
