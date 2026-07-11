import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

const ProductCard = ({ product }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link to={`/product/${product._id}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden bg-line/40 mb-3">
        <img
          src={product.image?.[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <p className="text-sm">{product.name}</p>
      <p className="text-sm text-ink/60">{currency}{product.price}</p>
    </Link>
  );
};

export default ProductCard;
