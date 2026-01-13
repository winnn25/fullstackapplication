function CategoryGrid({ categories, onSelect }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "30px",
      }}
    >
      {categories.map((c) => (
        <div
          key={c.id}
          onClick={() => onSelect(c)}
          style={{
            background: "#151515",
            borderRadius: "16px",
            padding: "25px",
            textAlign: "center",
            cursor: "pointer",
          }}
        >
          <img src={`/images/${c.name.toLowerCase()}.png`} height="80" />
          <h3>{c.name}</h3>
          <p style={{ color: "#aaa", fontSize: "14px" }}>{c.description}</p>
        </div>
      ))}
    </div>
  );
}

export default CategoryGrid;
