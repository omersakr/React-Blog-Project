import { supabase } from "./supabase";

export async function getAllPosts() {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
  
  return data || [];
}

export async function createPost(title, content, imageUrl, userId, userEmail) {
  const { data, error } = await supabase
    .from("posts")
    .insert([
      {
        title,
        content,
        image: imageUrl,
        user_id: userId,
        user_email: userEmail,
      },
    ])
    .select();

  if (error) {
    console.error("Error creating post:", error);
    return null;
  }
  return data[0];
}

export async function deletePost(id) {
  const { error } = await supabase.from("posts").delete().eq("id", id);

  if (error) {
    console.error("Error deleting post:", error);
    return false;
  }
  return true;
}

export async function updatePost(id, title, content, imageUrl) {
  const { data, error } = await supabase
    .from("posts")
    .update({
      title,
      content,
      image: imageUrl,
    })
    .eq("id", id)
    .select();

  if (error) {
    console.error("Error updating post:", error);
    return null;
  }
  return data[0];
}
