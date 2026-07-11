import { useContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const AdminLogin = ({ setAdminToken }) => {
  const { backendUrl } = useContext(ShopContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const res = await axios.post(`${backendUrl}/api/user/admin`, form);
      if (res.data.success) {
        localStorage.setItem("adminToken", res.data.token);
        setAdminToken(res.data.token);
        toast.success("Welcome back, admin");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Could not log in");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <h1 className="font-display text-3xl mb-2">Admin login</h1>
      <p className="text-sm text-ink/50 mb-8">
        Credentials come from the backend's .env file (ADMIN_EMAIL / ADMIN_PASSWORD).
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          type="email"
          placeholder="Admin email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border border-line px-4 py-3 text-sm"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border border-line px-4 py-3 text-sm"
        />
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-ink text-cream py-3 text-sm tracking-wide hover:bg-ink/90 transition-colors disabled:opacity-50"
        >
          {submitting ? "Please wait…" : "Log in"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
