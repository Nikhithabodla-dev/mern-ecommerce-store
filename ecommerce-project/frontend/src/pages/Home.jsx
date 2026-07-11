import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const { products, loadingProducts } = useContext(ShopContext);
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="uppercase tracking-[0.2em] text-xs text-clay mb-4">New season</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mb-6">
            Everyday clothes,<br />built to be worn.
          </h1>
          <p className="text-ink/60 max-w-md mb-8">
            Considered basics in honest materials — designed for daily wear,
            not just first impressions.
          </p>
          <Link
            to="/collection"
            className="inline-block bg-ink text-cream px-8 py-3 text-sm tracking-wide hover:bg-ink/90 transition-colors"
          >
            Shop the collection
          </Link>
        </div>
        <div className="aspect-[4/5] bg-line/50 overflow-hidden">
          <img
            src="https://picsum.photos/seed/nova-hero/800/1000"
            alt="Model wearing NOVA essentials"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Bestsellers */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl">Bestsellers</h2>
          <Link to="/collection" className="text-sm text-ink/60 hover:text-ink">
            View all
          </Link>
        </div>

        {loadingProducts ? (
          <p className="text-sm text-ink/50">Loading products…</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {bestsellers.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Value props */}
      <section className="bg-ink text-cream">
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-display text-lg mb-2">Free shipping</p>
            <p className="text-cream/60">On every order over $75, no code needed.</p>
          </div>
          <div>
            <p className="font-display text-lg mb-2">Easy returns</p>
            <p className="text-cream/60">30 days to return anything that doesn't fit.</p>
          </div>
          <div>
            <p className="font-display text-lg mb-2">Made to last</p>
            <p className="text-cream/60">Durable materials, tested for everyday wear.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
