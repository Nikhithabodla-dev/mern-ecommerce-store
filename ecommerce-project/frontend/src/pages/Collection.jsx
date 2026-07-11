import { useContext, useMemo, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

const Collection = () => {
  const { products, loadingProducts } = useContext(ShopContext);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("relevant");

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category));
    return ["All", ...unique];
  }, [products]);

  const visibleProducts = useMemo(() => {
    let list = [...products];

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }

    if (sort === "low-high") list.sort((a, b) => a.price - b.price);
    if (sort === "high-low") list.sort((a, b) => b.price - a.price);

    return list;
  }, [products, category, sort]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl mb-8">All products</h1>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 border-b border-line pb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                category === cat
                  ? "bg-ink text-cream border-ink"
                  : "border-line text-ink/60 hover:border-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="text-sm border border-line px-3 py-2 bg-transparent"
        >
          <option value="relevant">Sort: Relevant</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {loadingProducts ? (
        <p className="text-sm text-ink/50">Loading products…</p>
      ) : visibleProducts.length === 0 ? (
        <p className="text-sm text-ink/50">No products found in this category.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {visibleProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Collection;
