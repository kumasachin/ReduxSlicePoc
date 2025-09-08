import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import UserPage from "./pages/UserPage";
import ProductsPage from "./pages/ProductsPage";
import LegacyPage from "./pages/LegacyPage";

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">Redux State Management Demo</h1>
      <p className="app-subtitle">
        Explore different Redux patterns with this interactive demo
      </p>
      <nav className="nav-container">
        <Link to="/user">
          <button className="nav-button">User Management</button>
        </Link>
        <Link to="/products">
          <button className="nav-button">Product Catalog</button>
        </Link>
        <Link to="/legacy">
          <button className="nav-button">Classic Counter</button>
        </Link>
      </nav>
      <div className="page-container">
        <Routes>
          <Route path="/user" element={<UserPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/legacy" element={<LegacyPage />} />
          <Route path="*" element={<UserPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
