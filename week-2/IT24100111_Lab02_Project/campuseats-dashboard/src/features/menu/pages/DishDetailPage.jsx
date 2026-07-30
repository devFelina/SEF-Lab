import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

function DishDetailPage() {
    const { id } = useParams();
    const { data: dish, isLoading, error } = useFetch("/menu.json");

    const selectedDish = Array.isArray(dish)
        ? dish.find((item) => item.id === Number(id))
        : null;

    if (isLoading) return <p>Loading dish details…</p>;
    if (error) return <p>Could not load dish details: {error}</p>;
    if (!selectedDish) return <p>Dish not found.</p>;

    return (
        <div className="dish-detail">
            <h2>{selectedDish.name}</h2>
            <p>Price: Rs. {selectedDish.price.toFixed(2)}</p>
            <p>Category: {selectedDish.category}</p>
            <p>{selectedDish.available ? "Available" : "Sold out"}</p>
            <Link to="/order">Place Order</Link>
            <Link to="/">← Back to menu</Link> 
        </div>
    );
}

export default DishDetailPage;