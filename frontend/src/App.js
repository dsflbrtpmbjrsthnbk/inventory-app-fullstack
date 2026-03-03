
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [inventories, setInventories] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchInventories = async () => {
    const res = await axios.get("http://localhost:5000/api/inventory");
    setInventories(res.data);
  };

  const addInventory = async () => {
    await axios.post("http://localhost:5000/api/inventory", {
      title,
      description
    });
    setTitle("");
    setDescription("");
    fetchInventories();
  };

  useEffect(() => {
    fetchInventories();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory App</h1>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={addInventory}>Add</button>

      <ul>
        {inventories.map((inv) => (
          <li key={inv.id}>
            {inv.title} - {inv.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
