import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import { deletePost } from "../services/posts";
import toast from "react-hot-toast";

function PostCard({ post, onDelete, onOpenModal }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isOwner = user && user.id === post.user_id;

  const handleDelete = async () => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="text-white font-medium">Are you sure you want to delete this post?</p>
          <div className="flex gap-2">
            <button
              onClick={async () => {
                toast.dismiss(t.id);
                const loadingToast = toast.loading("Deleting...");
                const success = await deletePost(post.id);
                toast.dismiss(loadingToast);
                if (success) {
                  toast.success("Post deleted successfully!");
                  if (onDelete) onDelete(post.id);
                } else {
                  toast.error("Failed to delete post");
                }
              }}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all font-bold"
            >
              Delete
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-all font-bold"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        style: {
          background: "rgba(15, 23, 42, 0.98)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        },
      }
    );
  };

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
    <article className="backdrop-filter backdrop-blur-[40px] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden group hover:shadow-[0_20px_60px_rgba(0,240,255,0.15)] transition-all duration-500 flex flex-col h-full rounded-xl">
      <div 
        className="relative overflow-hidden h-48 cursor-pointer"
        onClick={() => onOpenModal(post)}
      >
        {post.image ? (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 to-black flex items-center justify-center">
            <span className="material-symbols-outlined text-white/20 text-6xl">article</span>
          </div>
        )}
        
        {isOwner && (
          <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 z-10">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/edit/${post.id}`);
              }}
              className="flex items-center gap-2 px-4 py-2 backdrop-filter backdrop-blur-[24px] border border-white/10 rounded-full text-xs uppercase tracking-widest text-white hover:bg-cyan-400/20 hover:border-cyan-400/50 transition-all font-bold">
              <span className="material-symbols-outlined text-sm">edit</span>
              EDIT
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              className="flex items-center gap-2 px-4 py-2 backdrop-filter backdrop-blur-[24px] border border-white/10 rounded-full text-xs uppercase tracking-widest text-white hover:bg-red-500/40 hover:border-red-500/50 transition-all font-bold"
            >
              <span className="material-symbols-outlined text-sm">delete</span>
              REMOVE
            </button>
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col relative cursor-pointer" onClick={() => onOpenModal(post)}>
        <h3 className="text-xl text-white mb-2 group-hover:text-cyan-400 transition-colors font-semibold">
          {post.title}
        </h3>
        <p className="text-slate-400 mb-4 line-clamp-2 text-sm">{post.content}</p>

        <button className="text-cyan-400 text-sm font-bold hover:text-cyan-300 transition-colors flex items-center gap-1 mb-4">
          <span>Read More</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 to-purple-500">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-2 border-slate-900 text-white font-bold text-xs">
                {getUserInitial()}
              </div>
            </div>
            <span className="text-sm font-bold text-white">
              {getUserName()}
            </span>
          </div>
          <span className="text-xs text-white/40">
            {new Date(post.created_at).toLocaleDateString("en-US")}
          </span>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
