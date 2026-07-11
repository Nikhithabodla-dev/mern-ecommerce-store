import { useContext, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Cart = () => {
  const { products, cartItems, currency, updateQuantity, getCartAmount, deliveryFee } =
    useContext(ShopContext);
  const navigate = useNavigate();

  const rows = useMemo(() => {
    const list = [];
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        const quantity = cartItems[itemId][size];
        if (quantity > 0) {
          const product = products.find((p) => p._id === itemId);
          if (product) list.push({ product, size, quantity });
        }
      }
    }
    return list;
  }, [cartItems, products]);

  const subtotal = getCartAmount();

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl mb-10">Your cart</h1>

      {rows.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-ink/60 mb-6">Your cart is empty.</p>
          <Link to="/collection" className="text-sm underline">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 divide-y divide-line">
            {rows.map(({ product, size, quantity }) => (
              <div key={`${product._id}-${size}`} className="flex gap-4 py-6">
                <div className="w-20 h-24 bg-line/40 overflow-hidden shrink-0">
                  <img
                    src={product.image?.[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm mb-1">{product.name}</p>
                  <p className="text-xs text-ink/50 mb-3">Size: {size}</p>
                  <p className="text-sm">{currency}{product.price}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      updateQuantity(product._id, size, Number(e.target.value))
                    }
                    className="w-16 border border-line text-center text-sm py-1"
                  />
                  <button
                    onClick={() => updateQuantity(product._id, size, 0)}
                    className="text-xs text-ink/40 hover:text-ink"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border border-line p-6 h-fit">
            <h2 className="font-display text-xl mb-6">Order summary</h2>
            <div className="flex justify-between text-sm mb-3">
              <span className="text-ink/60">Subtotal</span>
              <span>{currency}{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm mb-4">
              <span className="text-ink/60">Delivery</span>
              <span>{currency}{subtotal === 0 ? "0.00" : deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold border-t border-line pt-4 mb-6">
              <span>Total</span>
              <span>{currency}{(subtotal + (subtotal === 0 ? 0 : deliveryFee)).toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-ink text-cream py-3 text-sm tracking-wide hover:bg-ink/90 transition-colors"
            >
              Proceed to checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
