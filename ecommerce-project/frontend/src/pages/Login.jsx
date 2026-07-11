import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const Login = () => {
  const { backendUrl, setToken } = useContext(ShopContext);
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const endpoint = mode === "login" ? "/api/user/login" : "/api/user/register";
      const payload =
        mode === "login"
          ? { email: form.email, password: form.password }
          : form;

      const res = await axios.post(`${backendUrl}${endpoint}`, payload);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        toast.success(mode === "login" ? "Welcome back!" : "Account created");
        navigate("/");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong, please try again");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <h1 className="font-display text-3xl mb-2">
        {mode === "login" ? "Log in" : "Create an account"}
      </h1>
      <p className="text-sm text-ink/50 mb-8">
        {mode === "login"
          ? "Welcome back — enter your details below."
          : "Join NOVA to track orders and check out faster."}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <input
            required
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-line px-4 py-3 text-sm"
          />
        )}
        <input
          required
          type="email"
          name="email"
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          className="w-full border border-line px-4 py-3 text-sm"
        />
        <input
          required
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full border border-line px-4 py-3 text-sm"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-ink text-cream py-3 text-sm tracking-wide hover:bg-ink/90 transition-colors disabled:opacity-50"
        >
          {submitting ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
        </button>
      </form>

      <p className="text-sm text-ink/60 mt-6">
        {mode === "login" ? "New to NOVA?" : "Already have an account?"}{" "}
        <button
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="underline"
        >
          {mode === "login" ? "Create an account" : "Log in"}
        </button>
      </p>
    </div>
  );
};

export default Login;
