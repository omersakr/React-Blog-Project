import { useEffect } from "react";

function PostModal({ post, isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !post) return null;

  const getUserInitial = () => {
    if (post.user_email) {
      return post.user_email.charAt(0).toUpperCase();
    }
    if (post.user_id) {
      return post.user_id.charAt(0).toUpperCase();
    }
    return "U";
  };

  const getUserName = () => {
    if (post.user_email) {
      return post.user_email.split("@")[0];
    }
    if (post.user_id) {
      return post.user_id.substring(0, 8);
    }
    return "User";
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto backdrop-filter backdrop-blur-[40px] border border-white/10 rounded-2xl shadow-[0_20px_60px_rgba(0,240,255,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="sticky top-4 right-4 float-right z-10 w-10 h-10 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm border border-white/10 rounded-full hover:bg-red-500/20 hover:border-red-500/50 transition-all"
        >
          <span className="material-symbols-outlined text-white">close</span>
        </button>

        {post.image && (
          <div className="w-full h-[400px] overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-8 md:p-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 to-purple-500">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-2 border-slate-900 text-white font-bold">
                {getUserInitial()}
              </div>
            </div>
            <div>
              <p className="text-white font-bold">{getUserName()}</p>
              <p className="text-slate-400 text-sm">
                {new Date(post.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-6">
            {post.title}
          </h1>

          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span className="material-symbols-outlined text-cyan-400">
                schedule
              </span>
              <span>
                {new Date(post.created_at).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostModal;
