import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const initialAddress = {
  firstName: "",
  lastName: "",
  email: "",
  street: "",
  city: "",
  state: "",
  zipCode: "",
  country: "",
  phone: "",
};

const Checkout = () => {
  const { products, cartItems, getCartAmount, deliveryFee, backendUrl, token } =
    useContext(ShopContext);
  const navigate = useNavigate();
  const [address, setAddress] = useState(initialAddress);
  const [placing, setPlacing] = useState(false);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.info("Please log in to place an order");
      navigate("/login");
      return;
    }

    const items = [];
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        const quantity = cartItems[itemId][size];
        if (quantity > 0) {
          const product = products.find((p) => p._id === itemId);
          if (product) items.push({ ...product, size, quantity });
        }
      }
    }

    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      setPlacing(true);
      const amount = getCartAmount() + deliveryFee;
      const res = await axios.post(
        `${backendUrl}/api/order/place`,
        { items, amount, address },
        { headers: { token } }
      );

      if (res.data.success) {
        toast.success("Order placed successfully!");
        navigate("/orders");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl mb-10">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid md:grid-cols-2 gap-4">
        <input required name="firstName" placeholder="First name" value={address.firstName} onChange={handleChange} className="border border-line px-4 py-3 text-sm" />
        <input required name="lastName" placeholder="Last name" value={address.lastName} onChange={handleChange} className="border border-line px-4 py-3 text-sm" />
        <input required type="email" name="email" placeholder="Email address" value={address.email} onChange={handleChange} className="border border-line px-4 py-3 text-sm md:col-span-2" />
        <input required name="street" placeholder="Street address" value={address.street} onChange={handleChange} className="border border-line px-4 py-3 text-sm md:col-span-2" />
        <input required name="city" placeholder="City" value={address.city} onChange={handleChange} className="border border-line px-4 py-3 text-sm" />
        <input required name="state" placeholder="State" value={address.state} onChange={handleChange} className="border border-line px-4 py-3 text-sm" />
        <input required name="zipCode" placeholder="ZIP code" value={address.zipCode} onChange={handleChange} className="border border-line px-4 py-3 text-sm" />
        <input required name="country" placeholder="Country" value={address.country} onChange={handleChange} className="border border-line px-4 py-3 text-sm" />
        <input required name="phone" placeholder="Phone" value={address.phone} onChange={handleChange} className="border border-line px-4 py-3 text-sm md:col-span-2" />

        <div className="md:col-span-2 border border-line p-6 mt-4">
          <p className="text-sm font-semibold mb-4">Payment method</p>
          <div className="flex items-center gap-2 text-sm">
            <input type="radio" checked readOnly />
            <span>Cash on Delivery</span>
          </div>
          <p className="text-xs text-ink/40 mt-2">
            Online payment gateways (Stripe / Razorpay) can be added here later.
          </p>
        </div>

        <button
          type="submit"
          disabled={placing}
          className="md:col-span-2 bg-ink text-cream py-3 text-sm tracking-wide hover:bg-ink/90 transition-colors disabled:opacity-50 mt-4"
        >
          {placing ? "Placing order…" : "Place order"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
