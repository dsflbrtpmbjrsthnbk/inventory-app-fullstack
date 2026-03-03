
import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [inventories, setInventories] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchData = async () => {
    const res = await axios.get("/api/inventory");
    setInventories(res.data);
  };

  const addInventory = async () => {
    await axios.post("/api/inventory", { title, description });
    setTitle("");
    setDescription("");
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory App</h1>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button onClick={addInventory}>Add</button>

      <ul>
        {inventories.map(inv => (
          <li key={inv.id}>{inv.title} - {inv.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
