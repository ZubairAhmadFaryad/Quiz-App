import React, { useReducer, useState } from "react";

const initialState = {
  items: [
    {
      id: "1",
      title: "Going to Lahore",
      body: "Hi Friends I am going to Lahore for my vacations.",
      reactions: "4",
      userId: "user-9",
      tags: ["vacation", "Lahore", "Enjoying"],
    },
  ],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM":
      return { items: [...state.items, action.payload] };
    case "REMOVE_ITEM":
      return {
        items: state.items.filter((item, index) => index !== action.payload),
      };
    default:
      return state;
  }
};

const Shoppingcart = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // State for new item inputs
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const addItem = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: Date.now().toString(),
        title,
        body,
        reactions: "0",
        userId: "user-1",
        tags: ["new"],
      },
    });

    // Clear inputs
    setTitle("");
    setBody("");
  };

  const removeItem = (index) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: index,
    });
  };

  return (
    <div>
      <h2>Add a New Post</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button onClick={addItem}>Add Item</button>

      <h2>Posts</h2>
      <ul>
        {state.items.map((item, index) => (
          <li key={item.id}>
            <strong>{item.title}</strong>: {item.body}
            <button onClick={() => removeItem(index)}>Delete Item</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Shoppingcart;
