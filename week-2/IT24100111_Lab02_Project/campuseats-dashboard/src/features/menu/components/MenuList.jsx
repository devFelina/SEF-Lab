import DishCard from "./DishCard";
import { Link } from "react-router-dom";

function MenuList({ dishes }) {
    if (!dishes.length) return <p>No dishes match your search.</p>;
    return (
    <div className="menu-grid">
        {dishes.map((dish) => (
            <Link key={dish.id} to={`/dish/${dish.id}`} className="dish-link">
                <DishCard dish={dish} />
            </Link>
        ))}
    </div>
);
}
export default MenuList;
