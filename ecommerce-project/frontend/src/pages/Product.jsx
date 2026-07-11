import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [product, setProduct] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    const found = products.find((p) => p._id === productId);
    if (found) {
      setProduct(found);
      setImage(found.image?.[0]);
    }
  }, [productId, products]);

  if (!product) {
    return <div className="max-w-6xl mx-auto px-6 py-20 text-sm text-ink/50">Loading product…</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-[4/5] bg-line/40 overflow-hidden mb-4">
            <img src={image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.image?.length > 1 && (
            <div className="flex gap-3">
              {product.image.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImage(img)}
                  className="w-16 h-16 border border-line overflow-hidden"
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="font-display text-3xl mb-2">{product.name}</h1>
          <p className="text-xl text-ink/70 mb-6">{currency}{product.price}</p>
          <p className="text-sm text-ink/60 leading-relaxed mb-8">{product.description}</p>

          <div className="mb-8">
            <p className="text-sm font-semibold mb-3">Select size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-4 py-2 text-sm border ${
                    size === s ? "border-ink bg-ink text-cream" : "border-line hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => addToCart(product._id, size)}
            className="bg-ink text-cream px-10 py-3 text-sm tracking-wide hover:bg-ink/90 transition-colors"
          >
            Add to cart
          </button>

          <div className="mt-10 pt-6 border-t border-line text-xs text-ink/50 space-y-1">
            <p>100% authentic product</p>
            <p>Cash on delivery available</p>
            <p>Easy 30-day returns and exchange</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
