import { useEffect, useState } from "react";
import { fetchAllProducts, fetchCategories } from "../services/api";
import ProductGrid from "../components/ProductGrid";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
  });

  useEffect(() => {
    fetchAllProducts().then(setProducts);
    fetchCategories().then(setCategories);
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addProduct = () => {
    if (
      !newProduct.name ||
      !newProduct.description ||
      !newProduct.price ||
      !newProduct.stock ||
      !newProduct.categoryId
    ) {
      alert("All fields are required");
      return;
    }

    fetch("http://localhost:8080/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newProduct.name,
        description: newProduct.description,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        category: { id: Number(newProduct.categoryId) },
      }),
    }).then(() => {
      setShowAdd(false);
      setNewProduct({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
      });
      fetchAllProducts().then(setProducts);
    });
  };

  return (
    <div>
      {/* SEARCH + ADD */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px",
          marginBottom: "25px",
        }}
      >
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "300px" }}
        />

        <button
          style={{ fontSize: "20px", padding: "5px 15px" }}
          onClick={() => setShowAdd(!showAdd)}
        >
          +
        </button>
      </div>

      {/* ADD PRODUCT FORM */}
      {showAdd && (
        <div
          style={{
            maxWidth: "500px",
            margin: "0 auto 30px",
            background: "#1c1c1c",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>Add Product</h3>

          <input
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />

          <input
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
          />

          <select
            value={newProduct.categoryId}
            onChange={(e) =>
              setNewProduct({ ...newProduct, categoryId: e.target.value })
            }
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <button onClick={addProduct}>Done</button>
        </div>
      )}

      <ProductGrid
        products={filtered}
        onRefresh={() => fetchAllProducts().then(setProducts)}
      />
    </div>
  );
}

export default Products;
