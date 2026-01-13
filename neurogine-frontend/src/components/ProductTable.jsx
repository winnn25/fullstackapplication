function ProductTable({ products }) {
  if (!products.length) {
    return <p>No products for this category.</p>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
      }}
    >
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <img
            src={`/images/${p.name.toLowerCase().replaceAll(" ", "-")}.png`}
            alt={p.name}
            style={{ width: "100%", height: "120px", objectFit: "contain" }}
            onError={(e) => (e.target.src = "/images/placeholder.png")}
          />
          <h4>{p.name}</h4>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductTable;
