import { useEffect, useState } from "react";
import CategoryGrid from "../components/CategoryGrid";
import ProductGrid from "../components/ProductGrid";
import { fetchCategories, fetchProductsByCategory } from "../services/api";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    if (selected) {
      fetchProductsByCategory(selected.id).then(setProducts);
    }
  }, [selected]);

  return (
    <div>
      {!selected && (
        <CategoryGrid categories={categories} onSelect={setSelected} />
      )}

      {selected && (
        <>
          <button onClick={() => setSelected(null)}>← Back</button>
          <ProductGrid
            products={products}
            category={selected}
            onRefresh={() =>
              fetchProductsByCategory(selected.id).then(setProducts)
            }
          />
        </>
      )}
    </div>
  );
}

export default Categories;
