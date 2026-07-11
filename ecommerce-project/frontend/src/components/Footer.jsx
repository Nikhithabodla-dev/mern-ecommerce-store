const Footer = () => {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-xl mb-3">NOVA</p>
          <p className="text-sm text-ink/60 leading-relaxed max-w-xs">
            Considered essentials, made to be worn often and to last.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold mb-3">Shop</p>
          <ul className="space-y-2 text-sm text-ink/60">
            <li>New arrivals</li>
            <li>Bestsellers</li>
            <li>All products</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold mb-3">Support</p>
          <ul className="space-y-2 text-sm text-ink/60">
            <li>Shipping & returns</li>
            <li>Contact us</li>
            <li>Track an order</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-ink/40 pb-8">
        © {new Date().getFullYear()} NOVA. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
