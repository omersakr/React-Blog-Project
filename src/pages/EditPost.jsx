import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../Context/AuthContext";
import { updatePost } from "../services/posts";
import { uploadImage } from "../services/storage";
import { supabase } from "../services/supabase";
import Navbar from "../components/Navbar";

function EditPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [currentImage, setCurrentImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fetchingPost, setFetchingPost] = useState(true);

  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    setFetchingPost(true);
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      toast.error("Failed to load post");
      navigate("/");
      return;
    }

    if (data.user_id !== user?.id) {
      toast.error("You don't have permission to edit this post");
      navigate("/");
      return;
    }

    setTitle(data.title);
    setContent(data.content);
    setCurrentImage(data.image);
    setImagePreview(data.image);
    setFetchingPost(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!user) {
        toast.error("Please login first");
        return;
      }

      let imageUrl = currentImage;

      if (imageFile) {
        setUploading(true);
        toast.loading("Uploading image...", { id: "upload" });
        imageUrl = await uploadImage(imageFile);
        setUploading(false);
        toast.dismiss("upload");

        if (!imageUrl) {
          toast.error("Failed to upload image");
          return;
        }
        toast.success("Image uploaded successfully!");
      }

      toast.loading("Updating post...", { id: "update" });
      const post = await updatePost(id, title, content, imageUrl);
      toast.dismiss("update");

      if (post) {
        toast.success("Post updated successfully!");
        setTimeout(() => navigate("/"), 1000);
      } else {
        toast.error("Failed to update post");
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  if (fetchingPost) {
    return (
      <div className="min-h-screen bg-[#10131a] flex items-center justify-center">
        <div className="backdrop-filter backdrop-blur-[40px] border border-white/10 rounded-xl p-12 text-center">
          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-slate-400 text-lg">Loading post...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#10131a] bg-gradient-to-br from-[#10131a] via-[#10131a] to-[#1a0f2e]">
      <Navbar />

      <main className="pt-32 pb-20 px-6 md:px-10 max-w-4xl mx-auto">
        <div className="backdrop-filter backdrop-blur-[24px] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_30px_rgba(0,0,0,0.5)] rounded-[2rem] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-cyan-400/20 rounded-tl-[2rem]"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-purple-500/20 rounded-br-[2rem]"></div>

          <header className="mb-10 relative z-10 text-center">
            <h1 className="text-5xl font-bold text-cyan-400 mb-2">
              EDIT_POST
            </h1>
            <p className="text-slate-400 text-sm uppercase tracking-widest">
              Modify Neural Archive
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="group">
              <label className="text-xs uppercase tracking-widest text-slate-400 mb-2 block ml-1 font-bold">
                POST_IDENTIFIER
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-black/20 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5),inset_-1px_-1px_4px_rgba(255,255,255,0.05)] border border-white/5 rounded-xl p-6 text-3xl font-semibold text-cyan-400 placeholder:text-slate-700 focus:ring-2 focus:ring-cyan-400/30 transition-all"
                placeholder="ENTER SYSTEM HEADLINE..."
                required
              />
            </div>

            <div className="group">
              <label className="text-xs uppercase tracking-widest text-slate-400 mb-2 block ml-1 font-bold">
                VISUAL_ASSET_INJECTION
              </label>
              <div
                className="bg-black/20 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5),inset_-1px_-1px_4px_rgba(255,255,255,0.05)] border border-white/5 rounded-2xl border-dashed border-2 border-slate-700/30 p-12 text-center hover:border-cyan-400/40 transition-all flex flex-col items-center cursor-pointer"
                onClick={() => document.getElementById("imageInput").click()}
              >
                {imagePreview ? (
                  <div className="w-full">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-64 object-cover rounded-xl mb-4"
                    />
                    <p className="text-xs text-cyan-400 uppercase tracking-widest">
                      {imageFile ? "New Image Selected ✓" : "Current Image"}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                      <span className="material-symbols-outlined text-cyan-400 text-3xl">cloud_upload</span>
                    </div>
                    <p className="text-xs text-cyan-400 mb-1 uppercase tracking-widest font-bold">
                      DROP ARCHIVE OR BROWSE
                    </p>
                    <p className="text-xs text-slate-500 uppercase tracking-tighter">
                      MAX SIZE: 10MB
                    </p>
                  </>
                )}
              </div>
              <input
                id="imageInput"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            <div className="group">
              <label className="text-xs uppercase tracking-widest text-slate-400 mb-2 block ml-1 font-bold">
                TRANSMISSION_BODY
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-black/20 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5),inset_-1px_-1px_4px_rgba(255,255,255,0.05)] border border-white/5 rounded-2xl p-8 text-lg text-white placeholder:text-slate-700 focus:ring-2 focus:ring-cyan-400/30 transition-all leading-relaxed resize-none"
                placeholder="START_TRANSMISSION..."
                rows="12"
                required
              ></textarea>
            </div>

            <div className="flex flex-col md:flex-row justify-end items-center pt-8 border-t border-white/5 gap-6">
              <div className="flex gap-4 w-full md:w-auto">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="flex-1 md:flex-none backdrop-filter backdrop-blur-[24px] border border-white/10 px-8 py-3 rounded-xl text-sm tracking-widest uppercase hover:bg-white/10 transition-all active:scale-95 text-white font-bold"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={loading || uploading}
                  className="flex-1 md:flex-none bg-gradient-to-r from-cyan-400 to-purple-500 px-10 py-3 rounded-xl text-sm tracking-widest uppercase text-slate-950 font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(182,0,248,0.5)] transition-all active:scale-95 disabled:opacity-50"
                >
                  {uploading
                    ? "UPLOADING..."
                    : loading
                      ? "UPDATING..."
                      : "UPDATE"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>

      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-cyan-400/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
    </div>
  );
}

export default EditPost;
