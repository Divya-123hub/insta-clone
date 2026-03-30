import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Cookies from "js-cookie";
import { FaHeart, FaRegComment, FaShare } from "react-icons/fa";

function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  // ❤️ Like state
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  // 💬 Comment state
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);

  // 🔥 Fetch post
  useEffect(() => {
    const fetchPost = async () => {
      const jwtToken = Cookies.get("jwt_token");

      if (!jwtToken) {
        setError("User not authenticated");
        return;
      }

      try {
        const response = await fetch("/insta-share/posts", {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        });

        if (!response.ok) throw new Error("Failed");

        const data = await response.json();

        const foundPost = data.posts.find((p) => p.post_id.toString() === id);

        if (!foundPost) {
          setError("Post not found");
        } else {
          setPost(foundPost);
          setLikes(foundPost.likes_count || 0);
        }
      } catch (err) {
        console.log(err);
        setError("Unable to load post");
      }
    };

    fetchPost();
  }, [id]);

  // ❤️ Like toggle
  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  // 💬 Add comment
  const handleAddComment = () => {
    if (commentText.trim() === "") return;

    const newComment = {
      id: Date.now(),
      text: commentText,
    };

    setComments([...comments, newComment]);
    setCommentText("");
  };

  // ❌ Error UI
  if (error) {
    return <p className="text-center mt-6 text-red-500">{error}</p>;
  }

  // ⏳ Loading UI
  if (!post) {
    return <p className="text-center mt-6">Loading...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-6 p-4 border rounded shadow bg-white">
      {/* 👤 Profile */}
      <div className="flex items-center gap-2 mb-4">
        <img
          src={post.profile_pic}
          alt={post.user_name}
          className="w-10 h-10 rounded-full"
        />
        <p className="font-semibold">{post.user_name}</p>
      </div>

      {/* 📸 Post Image */}
      <img
        src={post.post_details.image_url}
        alt="post"
        className="w-full rounded mb-2"
      />

      {/* ❤️💬📤 Actions */}
      <div className="flex items-center gap-5 mt-2 text-xl">
        {/* ❤️ Like */}
        <button onClick={handleLike}>
          <FaHeart
            className={`cursor-pointer ${
              liked ? "text-red-500" : "text-gray-500"
            }`}
          />
        </button>

        {/* 💬 Comment */}
        <button onClick={() => setShowComments(!showComments)}>
          <FaRegComment className="cursor-pointer text-gray-500 hover:text-black" />
        </button>

        {/* 📤 Share */}
        <FaShare className="cursor-pointer text-gray-500 hover:text-black" />
      </div>

      {/* ❤️ Likes count */}
      <p className="text-sm font-semibold mt-2">{likes} likes</p>

      {/* 📝 Caption */}
      <p className="mt-2 text-sm">
        <span className="font-semibold">{post.user_name}</span>{" "}
        {post.post_details.caption}
      </p>

      {/* 💬 COMMENT SECTION */}
      {showComments && (
        <div className="mt-3">
          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 border px-2 py-1 rounded text-sm"
            />

            <button
              onClick={handleAddComment}
              className="text-blue-500 font-semibold"
            >
              Post
            </button>
          </div>

          {/* Comments List */}
          <div className="mt-2 space-y-1">
            {comments.map((c) => (
              <p key={c.id} className="text-sm">
                <span className="font-semibold">You</span> {c.text}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PostDetails;
