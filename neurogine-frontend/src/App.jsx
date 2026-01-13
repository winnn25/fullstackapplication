import { useState } from "react";
import TopNav from "./components/TopNav";
import Dashboard from "./pages/Dashboard";
import Categories from "./pages/Categories";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./auth.css";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );
  const [showLogin, setShowLogin] = useState(true);

  // NOT AUTHENTICATED
  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#0b0b0b",
        }}
      >
        <div className={`auth-container ${!showLogin ? "show-register" : ""}`}>
          <div className="forms-wrapper">
            <div className="auth-form">
              <Login onLogin={() => setIsAuthenticated(true)} />
            </div>

            <div className="auth-form">
              <Register />
            </div>
          </div>

          <div className="overlay">
            <h2>{showLogin ? "New Here?" : "Welcome Back"}</h2>
            <p>
              {showLogin
                ? "Create an account to get started"
                : "Login to continue"}
            </p>
            <button onClick={() => setShowLogin(!showLogin)}>
              {showLogin ? "Register" : "Login"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // LOGOUT
  if (page === "Logout") {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setPage("Dashboard");
    return null;
  }

  // AUTHENTICATED APP
  return (
    <div style={{ background: "#0b0b0b", minHeight: "100vh", color: "#fff" }}>
      <TopNav currentPage={page} setPage={setPage} />

      <div style={{ padding: "40px" }}>
        {page === "Dashboard" && <Dashboard />}
        {page === "Categories" && <Categories />}
        {page === "Products" && <Products />}
        {page === "About" && <div>About Me</div>}
      </div>
    </div>
  );
}

export default App;
