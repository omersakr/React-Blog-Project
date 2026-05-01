import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPosts } from "../services/posts";
import PostCard from "../components/PostCard";
import PostModal from "../components/PostModal";
import Navbar from "../components/Navbar";
import { useAuth } from "../Context/AuthContext";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowFloatingButton(true);
      } else {
        setShowFloatingButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    const data = await getAllPosts();
    setPosts(data);
    setLoading(false);
  };

  const handleDelete = (postId) => {
    setPosts(posts.filter((post) => post.id !== postId));
  };

  const handleOpenModal = (post) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPost(null), 300);
  };

  return (
    <div className="min-h-screen bg-[#101419]">
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500 opacity-40 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500 opacity-20 blur-[120px] rounded-full -z-10"></div>

      <Navbar />

      <main className="pt-32 pb-20 px-10 max-w-screen-2xl mx-auto">
        <section className="mb-20">
          <h1 className="text-6xl font-bold text-white mb-4 pb-2">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Valki-Blog
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mb-8">
            Discover amazing stories, insights, and ideas from our community of
            writers.
          </p>

          <div className="flex justify-center mt-16">
            {user ? (
              <div className="text-center max-w-2xl">
                <p className="text-slate-300 text-xl mb-8">
                  Ready to share your thoughts or journey with the community?
                </p>
                <button
                  onClick={() => navigate("/create")}
                  className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold rounded-full hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all transform hover:scale-105 text-lg"
                >
                  Create New Post
                </button>
              </div>
            ) : (
              <div className="text-center max-w-2xl">
                <p className="text-slate-300 text-xl mb-8">
                  Start sharing your stories and connect with readers around the
                  world.
                </p>
                <button
                  onClick={() => navigate("/login")}
                  className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold rounded-full hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all transform hover:scale-105 text-lg"
                >
                  Sign In to Get Started
                </button>
              </div>
            )}
          </div>
        </section>

        <section>
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-white">Recent Posts</h2>
            <div className="h-1 w-12 bg-cyan-400 mt-2 rounded-full"></div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="backdrop-filter backdrop-blur-[40px] border border-white/10 rounded-xl overflow-hidden animate-pulse"
                >
                  <div className="h-48 bg-slate-800/50"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-slate-800/50 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-800/50 rounded w-full"></div>
                    <div className="h-4 bg-slate-800/50 rounded w-5/6"></div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800/50"></div>
                        <div className="h-4 bg-slate-800/50 rounded w-20"></div>
                      </div>
                      <div className="h-3 bg-slate-800/50 rounded w-16"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="flex items-center justify-center py-32">
              <div className="backdrop-filter backdrop-blur-[40px] border border-white/10 rounded-xl p-16 text-center max-w-2xl">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-6xl text-cyan-400">
                    auto_awesome
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  No Posts Yet
                </h3>
                <p className="text-slate-400 text-lg mb-8">
                  Be the first to share your story with the community.
                </p>
                {user && (
                  <button
                    onClick={() => navigate("/create")}
                    className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold rounded-full hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all transform hover:scale-105"
                  >
                    Create First Post
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onDelete={handleDelete}
                  onOpenModal={handleOpenModal}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <PostModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {user && showFloatingButton && (
        <button
          onClick={() => navigate("/create")}
          className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:shadow-[0_0_50px_rgba(0,240,255,0.8)] transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center z-50 animate-fade-in"
        >
          <span className="material-symbols-outlined text-3xl text-white font-bold">
            add
          </span>
        </button>
      )}

      <footer className="w-full border-t border-white/5 bg-slate-950/60 backdrop-blur-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.8)]">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 py-10 gap-6 max-w-screen-2xl mx-auto">
          <div className="text-cyan-400 font-bold text-xl">Valki-Blog</div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            © 2026 Valki Blog. All rights reserved. Powered by OS Company.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
