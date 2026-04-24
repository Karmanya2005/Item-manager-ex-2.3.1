import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/items");
      setItems(res.data);
      setLoading(false);
    } catch (err) {
      setError("Error fetching data");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    if (!name) return;
    await axios.post("http://localhost:5000/api/items", { name });
    setName("");
    fetchItems();
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center">📦 Item Manager</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <ul className="list-group mt-3">
        {items.map((item) => (
          <li key={item._id} className="list-group-item">
            {item.name}
          </li>
        ))}
      </ul>

      <input
        className="form-control mt-4"
        placeholder="Enter item"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button className="btn btn-primary mt-2 w-100" onClick={addItem}>
        Add Item
      </button>
    </div>
  );
}

export default App;