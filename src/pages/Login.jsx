import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../Context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await login(email, password);
        if (error) throw error;
        toast.success("Logged in successfully!");
      } else {
        const { error } = await register(email, password);
        if (error) throw error;
        toast.success("Account created successfully!");
      }
      setTimeout(() => navigate("/"), 500);
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101419] relative overflow-hidden flex flex-col">
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px]"></div>

      <main className="flex-grow flex items-center justify-center p-10 relative z-10">
        <div className="w-full max-w-5xl grid md:grid-cols-2 backdrop-filter backdrop-blur-[40px] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_25px_50px_-12px_rgba(0,0,0,0.5)] rounded-xl overflow-hidden">
          <div className="hidden md:flex relative overflow-hidden p-12 flex-col justify-center border-r border-white/10 bg-slate-900/40">
            <div className="relative z-20">
              <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-blue-500 to-cyan-400 tracking-tighter mb-8">
                Valki-Blog
              </h1>
              <p className="text-lg text-slate-400 max-w-xs">
                Share your thoughts, stories, and ideas with the world.
              </p>
            </div>
          </div>

          <div className="flex flex-col p-12 justify-center">
            <div className="mb-10 md:hidden">
              <h2 className="text-3xl font-bold text-cyan-400 tracking-tighter">
                Valki-Blog
              </h2>
            </div>

            <div className="space-y-2 mb-8">
              <h2 className="text-3xl font-semibold text-white">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-slate-400">
                {isLogin
                  ? "Sign in to access your dashboard."
                  : "Join us and start creating."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-400 ml-1 font-bold">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/5 rounded-full py-4 px-6 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-400 ml-1 font-bold">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/5 rounded-full py-4 px-6 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="pt-4 space-y-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold py-4 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transform hover:scale-[1.02] transition-all disabled:opacity-50"
                >
                  {loading ? "Loading..." : isLogin ? "Login" : "Register"}
                </button>

                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="w-full bg-white/5 border border-white/10 text-white font-medium py-4 rounded-full hover:bg-white/10 transition-all"
                >
                  {isLogin
                    ? "Need an account? Register"
                    : "Have an account? Login"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-white/5 bg-slate-950/60 backdrop-blur-2xl flex justify-center items-center px-12 py-6 relative z-10">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
           © 2026 Valki Blog. All rights reserved.
Powered by OS Company.
        </p>
      </footer>
    </div>
  );
}

export default Login;
