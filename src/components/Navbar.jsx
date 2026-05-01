import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-slate-950/40 backdrop-blur-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      <div className="flex justify-between items-center px-10 py-5 w-full max-w-screen-2xl mx-auto">
        <Link
          to="/"
          className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-blue-500 to-cyan-400 animate-pulse"
        >
          Valki-Blog
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium tracking-wide">
          <Link to="/" className="text-cyan-400 border-b-2 border-cyan-400 pb-1">
            Home
          </Link>
          {!user && (
            <>
              <Link to="/login" className="text-slate-400 hover:text-cyan-400 transition-colors">
                Login
              </Link>
              <Link to="/login?mode=register" className="text-slate-400 hover:text-cyan-400 transition-colors">
                Register
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-white">
                  Hi, {user.user_metadata?.username || user.email?.split("@")[0]}
                </span>
                <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 to-purple-500 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-2 border-slate-900 text-white font-bold">
                    {(user.user_metadata?.username || user.email)?.charAt(0).toUpperCase()}
                  </div>
                </div>
              </div>

              <button
                onClick={logout}
                className="text-sm font-bold text-slate-400 hover:text-red-400 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-4 border-l border-white/10">
              <Link
                to="/login"
                className="text-sm font-bold text-slate-400 hover:text-cyan-400"
              >
                Login
              </Link>
              <span className="text-white/20">/</span>
              <Link
                to="/login?mode=register"
                className="text-sm font-bold text-slate-400 hover:text-cyan-400"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
