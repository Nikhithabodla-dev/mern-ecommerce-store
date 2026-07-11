import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center">
      <h1 className="font-display text-5xl mb-4">404</h1>
      <p className="text-ink/60 mb-8">This page doesn't exist.</p>
      <Link to="/" className="text-sm underline">Back to home</Link>
    </div>
  );
};

export default NotFound;
