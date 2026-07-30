import { Routes, Route, NavLink } from "react-router-dom";
import MenuPage from "./features/menu/pages/MenuPage";
import DishDetailPage from "./features/menu/pages/DishDetailPage";
import OrderPage from "./features/menu/pages/OrderPage";

export default function App() {
  return (
    <div className="app-shell">
      <nav>
        <div>
          <p className="brand-title">CampusEats Menu</p>
          <p className="brand-subtitle">Choose your favourite campus meal.</p>
        </div>
        <div className="nav-links">
          <NavLink to="/">Menu</NavLink>
          <NavLink to="/order">Place Order</NavLink>
        </div>
      </nav>
      <main className="app-content">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/dish/:id" element={<DishDetailPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="*" element={<p>404 — Page not found</p>} />
        </Routes>
      </main>
    </div>
  );
}
