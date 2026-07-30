import { useState } from "react";

function OrderPage() {
    const [form, setForm] = useState({ name: "", email: "", qty: 1 });
    const [errors, setErrors] = useState({});
    const [done, setDone] = useState(false);

    function validate(v) {
    const e = {};
    if (v.name.trim().length < 2) e.name = "Name too short";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email))
        e.email = "Enter a valid email";
    if (Number(v.qty) < 1) e.qty = "Qty must be ≥ 1";
    return e;
    }
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    function handleSubmit(e) {
        e.preventDefault();
        const found = validate(form);
        setErrors(found);
    if (Object.keys(found).length === 0) setDone(true);
    }

    if (done) {
        return (
            <section className="order-success">
                <span className="order-success-icon">✓</span>
                <h2>Order received!</h2>
                <p>Thanks, {form.name}. Your order has been placed successfully.</p>
            </section>
        );
    }
    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
            {errors.name && <span> {errors.name}</span>}
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            {errors.email && <span> {errors.email}</span>}
            <input name="qty" type="number" placeholder="Quantity" value={form.qty}
                onChange={handleChange} />
            {errors.qty && <span> {errors.qty}</span>}
            <button className="btn-submit" type="submit">Submit order</button>
        </form>
    );
}
export default OrderPage;
