import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function SearchResults() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(search).get("query");

  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    const fetchResults = async () => {
      setLoading(true);
      const jwtToken = Cookies.get("jwt_token");

      try {
        const response = await fetch(`/insta-share/posts`, {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        });

        if (!response.ok) throw new Error("Failed");

        const data = await response.json();

        const filtered = data.posts.filter((post) => {
          const caption = post.post_details.caption.toLowerCase();
          const username = post.user_name.toLowerCase();
          const searchText = query.toLowerCase();

          return caption.includes(searchText) || username.includes(searchText);
        });

        if (filtered.length === 0) {
          setError("No results found");
          setResults([]);
        } else {
          setResults(filtered);
          setError("");
        }
      } catch (err) {
        console.log(err);
        setError("Something went wrong");
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="max-w-4xl mx-auto mt-6 px-4">
      <h2 className="text-lg font-semibold mb-4">
        Search results for "{query}"
      </h2>

      {loading && <p className="text-center mt-6">Loading...</p>}

      {error && !loading && (
        <p className="text-center mt-6 text-red-500">{error}</p>
      )}

      {!loading &&
        results.length > 0 &&
        results.map((post) => (
          <div
            key={post.post_id}
            onClick={() => navigate(`/post/${post.post_id}`)}
            className="border rounded-lg mb-6 p-3 shadow-sm cursor-pointer hover:shadow-md transition"
          >
            {/* Profile */}
            <div className="flex items-center gap-2 mb-2">
              <img
                src={post.profile_pic}
                alt={post.user_name}
                className="w-8 h-8 rounded-full"
              />
              <p className="font-semibold text-sm">{post.user_name}</p>
            </div>

            {/* Post Image */}
            <img
              src={post.post_details.image_url}
              alt="post"
              className="w-full h-[300px] object-cover rounded"
            />

            {/* Caption */}
            <p className="mt-2 text-sm">{post.post_details.caption}</p>
          </div>
        ))}
    </div>
  );
}

export default SearchResults;
