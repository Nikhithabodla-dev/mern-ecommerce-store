import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  sizes: "",
  bestseller: false,
};

const Admin = ({ adminToken, setAdminToken }) => {
  const { backendUrl, currency } = useContext(ShopContext);
  const [tab, setTab] = useState("add"); // 'add' | 'products' | 'orders'
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const headers = { token: adminToken };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setAdminToken("");
  };

  const loadProducts = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/product/list`);
      if (res.data.success) setProducts(res.data.products);
    } catch (error) {
      console.error(error);
    }
  };

  const loadOrders = async () => {
    try {
      const res = await axios.post(`${backendUrl}/api/order/list`, {}, { headers });
      if (res.data.success) setOrders(res.data.orders);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (tab === "products") loadProducts();
    if (tab === "orders") loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      toast.error("Please choose a product image");
      return;
    }

    try {
      setSubmitting(true);
      const data = new FormData();
      data.append("name", form.name);
      data.append("description", form.description);
      data.append("price", form.price);
      data.append("category", form.category);
      data.append(
        "sizes",
        JSON.stringify(form.sizes.split(",").map((s) => s.trim()).filter(Boolean))
      );
      data.append("bestseller", form.bestseller);
      data.append("image1", imageFile);

      const res = await axios.post(`${backendUrl}/api/product/add`, data, {
        headers: { ...headers, "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        toast.success("Product added");
        setForm(emptyForm);
        setImageFile(null);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Could not add product");
    } finally {
      setSubmitting(false);
    }
  };

  const removeProduct = async (id) => {
    try {
      const res = await axios.post(`${backendUrl}/api/product/remove`, { id }, { headers });
      if (res.data.success) {
        toast.success("Product removed");
        loadProducts();
      }
    } catch (error) {
      console.error(error);
      toast.error("Could not remove product");
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await axios.post(`${backendUrl}/api/order/status`, { orderId, status }, { headers });
      loadOrders();
    } catch (error) {
      console.error(error);
      toast.error("Could not update status");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-10">
        <h1 className="font-display text-3xl">Admin dashboard</h1>
        <button onClick={logout} className="text-sm text-ink/60 hover:text-ink">
          Log out
        </button>
      </div>

      <div className="flex gap-2 mb-10 border-b border-line">
        {["add", "products", "orders"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm capitalize border-b-2 -mb-px ${
              tab === t ? "border-ink font-semibold" : "border-transparent text-ink/50"
            }`}
          >
            {t === "add" ? "Add product" : t}
          </button>
        ))}
      </div>

      {tab === "add" && (
        <form onSubmit={handleAddProduct} className="grid md:grid-cols-2 gap-4 max-w-2xl">
          <input
            required
            placeholder="Product name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border border-line px-4 py-3 text-sm md:col-span-2"
          />
          <textarea
            required
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border border-line px-4 py-3 text-sm md:col-span-2"
            rows={3}
          />
          <input
            required
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="border border-line px-4 py-3 text-sm"
          />
          <input
            required
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border border-line px-4 py-3 text-sm"
          />
          <input
            required
            placeholder="Sizes, comma separated (e.g. S, M, L)"
            value={form.sizes}
            onChange={(e) => setForm({ ...form, sizes: e.target.value })}
            className="border border-line px-4 py-3 text-sm md:col-span-2"
          />
          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input
              type="checkbox"
              checked={form.bestseller}
              onChange={(e) => setForm({ ...form, bestseller: e.target.checked })}
            />
            Mark as bestseller
          </label>
          <input
            required
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="text-sm md:col-span-2"
          />
          <button
            type="submit"
            disabled={submitting}
            className="md:col-span-2 bg-ink text-cream py-3 text-sm tracking-wide hover:bg-ink/90 transition-colors disabled:opacity-50"
          >
            {submitting ? "Adding…" : "Add product"}
          </button>
        </form>
      )}

      {tab === "products" && (
        <div className="space-y-3">
          {products.length === 0 ? (
            <p className="text-sm text-ink/50">No products yet.</p>
          ) : (
            products.map((p) => (
              <div key={p._id} className="flex items-center gap-4 border border-line p-3">
                <img src={p.image?.[0]} alt={p.name} className="w-14 h-14 object-cover" />
                <div className="flex-1">
                  <p className="text-sm">{p.name}</p>
                  <p className="text-xs text-ink/50">{p.category}</p>
                </div>
                <p className="text-sm">{currency}{p.price}</p>
                <button
                  onClick={() => removeProduct(p._id)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "orders" && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <p className="text-sm text-ink/50">No orders yet.</p>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="border border-line p-5">
                <div className="flex flex-wrap justify-between gap-2 text-sm mb-3">
                  <span>Order #{order._id.slice(-6)}</span>
                  <span>{order.address.firstName} {order.address.lastName}, {order.address.city}</span>
                  <span className="font-semibold">{currency}{order.amount}</span>
                </div>
                <div className="text-xs text-ink/50 mb-3">
                  {order.items.map((it) => `${it.name} x${it.quantity} (${it.size})`).join(", ")}
                </div>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className="border border-line text-sm px-3 py-2"
                >
                  <option>Order Placed</option>
                  <option>Packing</option>
                  <option>Shipped</option>
                  <option>Out for Delivery</option>
                  <option>Delivered</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;
