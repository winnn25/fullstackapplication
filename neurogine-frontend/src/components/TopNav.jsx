function TopNav({ currentPage, setPage }) {
  const tabs = ["Dashboard", "Categories", "Products", "About", "Logout"];

  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        padding: "20px 40px",
        background: "#111",
        color: "#fff",
        alignItems: "center",
      }}
    >
      {tabs.map((t) => (
        <span
          key={t}
          onClick={() => {
            if (t === "Logout") {
              if (window.confirm("Are you sure you want to log out?")) {
                setPage("Logout");
              }
            } else {
              setPage(t);
            }
          }}
          style={{
            cursor: "pointer",
            color: currentPage === t ? "#4da3ff" : "#ccc",
            fontWeight: currentPage === t ? "bold" : "normal",
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export default TopNav;
