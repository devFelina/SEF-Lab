import { useMemo, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import MenuList from "../components/MenuList";
import { useFetch } from "../hooks/useFetch";

function MenuPage() {
    const [query, setQuery] = useState("");
    const debounced = useDebounce(query, 400);
    const { data: dishes, isLoading, error } = useFetch("/menu.json");

    const filtered = useMemo(() => {
        if (!Array.isArray(dishes)) return [];
        const value = debounced.toLowerCase();
        return dishes.filter((dish) =>
            dish.name.toLowerCase().includes(value)
        );
    }, [dishes, debounced]);

    if (isLoading) return <p>Loading menu…</p>;
    if (error) return <p>Could not load menu: {error}</p>;

    return (
        <section className="menu-page">
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
            />
            <MenuList dishes={filtered}
             />
        </section>
    );
}

export default MenuPage;
