import { useState } from "react";

function ProductGrid({ products, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
  });

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
    });
  };

  const saveEdit = (id) => {
    fetch(`http://localhost:8080/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Update failed");
        return res.json();
      })
      .then(() => {
        setEditingId(null);
        onRefresh(); // re-fetch from DB
      })
      .catch((err) => {
        alert("Failed to update product");
        console.error(err);
      });
  };

  const deleteProduct = (id) => {
    fetch(`http://localhost:8080/api/products/${id}`, {
      method: "DELETE",
    }).then(onRefresh);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "25px",
      }}
    >
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            background: "#1c1c1c",
            padding: "20px",
            borderRadius: "14px",
          }}
        >
          {editingId === p.id ? (
            <>
              <label>
                Name:
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label>
                Desc:
                <input
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </label>

              <label>
                Price:
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: Number(e.target.value) })
                  }
                />
              </label>

              <label>
                Stock:
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) =>
                    setForm({ ...form, stock: Number(e.target.value) })
                  }
                />
              </label>

              <button onClick={() => saveEdit(p.id)}>Save</button>
            </>
          ) : (
            <>
              <h4>{p.name}</h4>
              <p style={{ color: "#aaa" }}>{p.description}</p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr 1fr",
                  marginTop: "15px",
                }}
              >
                <div>RM {p.price}</div>
                <div>Stock: {p.stock}</div>
                <div
                  style={{ cursor: "pointer", color: "#4da3ff" }}
                  onClick={() => startEdit(p)}
                >
                  Edit
                </div>
                <div
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
