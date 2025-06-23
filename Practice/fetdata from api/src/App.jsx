import { useEffect } from "react";
import { useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);

  const fruits = ["apple", "mango", "orange"];

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);
  return (
    <div>
      <h2>Users:</h2>

      <ul>
        {fruits.map((fruits, index) => (
          <li key={index}>{fruits}</li>
        ))}

        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;

// const updatedtasks = tasks.filter((_, i) => i !== index);
// setTasks(updatedtasks);
