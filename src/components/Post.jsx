import { FaHeart, FaRegComment, FaShare } from "react-icons/fa";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";

function Post() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState({});
  const [showHeart, setShowHeart] = useState({});
  const [openComments, setOpenComments] = useState({});
  const [comments, setComments] = useState({});
  const [commentInput, setCommentInput] = useState({});

  useEffect(() => {
    const fetchPosts = async () => {
      const jwtToken = Cookies.get("jwt_token");

      try {
        const response = await fetch("/insta-share/posts", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();
        setPosts(data.posts);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPosts();
  }, []);

  // ❤️ Toggle like
  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  // ❤️ Double click like + animation
  const handleDoubleClick = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: true,
    }));

    setShowHeart((prev) => ({
      ...prev,
      [postId]: true,
    }));

    setTimeout(() => {
      setShowHeart((prev) => ({
        ...prev,
        [postId]: false,
      }));
    }, 700);
  };

  // 💬 Toggle comments
  const toggleComments = (postId) => {
    setOpenComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  // 💬 Add comment
  const addComment = (postId) => {
    if (!commentInput[postId]) return;

    setComments((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), commentInput[postId]],
    }));

    setCommentInput((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div
          key={post.post_id}
          className="w-full grid justify-center bg-white border border-gray-200 rounded-lg"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3">
            <img
              src={post.profile_pic}
              alt={post.user_name}
              className="w-8 h-8 rounded-full"
            />
            <p className="text-sm font-semibold">{post.user_name}</p>
          </div>

          {/* Post Image */}
          <div className="relative">
            <img
              src={post.post_details.image_url}
              alt="post"
              className="w-[800px] h-[550px] flex items-center justify-center bg-black"
              onDoubleClick={() => handleDoubleClick(post.post_id)}
            />

            {showHeart[post.post_id] && (
              <FaHeart className="absolute top-1/2 left-1/2 text-white text-7xl transform -translate-x-1/2 -translate-y-1/2 opacity-90 animate-ping" />
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 px-4 py-3">
            <FaHeart
              onClick={() => toggleLike(post.post_id)}
              className={`cursor-pointer text-xl ${
                likedPosts[post.post_id] ? "text-red-500" : "text-gray-300"
              }`}
            />
            <FaRegComment
              className="text-xl cursor-pointer"
              onClick={() => toggleComments(post.post_id)}
            />
            <FaShare className="text-xl cursor-pointer" />
          </div>

          {/* Post Details */}
          <div className="px-4 pb-4">
            <p className="text-sm font-semibold">
              {likedPosts[post.post_id]
                ? post.likes_count + 1
                : post.likes_count}{" "}
              likes
            </p>

            <p className="text-sm">
              <span className="font-semibold">{post.user_name}</span>{" "}
              {post.post_details.caption}
            </p>

            <p className="text-xs text-gray-400">{post.created_at}</p>

            {/* Comments Section */}
            {openComments[post.post_id] && (
              <div className="mt-3 space-y-2">
                {(comments[post.post_id] || []).map((c, index) => (
                  <p key={index} className="text-sm">
                    <span className="font-semibold">You</span> {c}
                  </p>
                ))}

                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={commentInput[post.post_id] || ""}
                    onChange={(e) =>
                      setCommentInput((prev) => ({
                        ...prev,
                        [post.post_id]: e.target.value,
                      }))
                    }
                    className="w-full border rounded px-2 py-1 text-sm"
                  />
                  <button
                    onClick={() => addComment(post.post_id)}
                    className="text-blue-500 text-sm font-semibold"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Post;
