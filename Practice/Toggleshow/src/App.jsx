import { useState } from "react";
import "./App.css";

const ToggleText = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Hello ${name}`);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placehorlder="enter your name "
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>

      <div>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? "Hide" : "Show"} Text
        </button>
        {isVisible && <p> THis is some toggle text </p>}
      </div>
    </form>
  );
};
export default ToggleText;
