import Navbar from "./Navbar";
import { useEffect, useState } from "react";
import { BsGrid3X3 } from "react-icons/bs";
import Cookies from "js-cookie";

function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const jwtToken = Cookies.get("jwt_token");

  const fetchProfile = async () => {
    setLoading(true);
    setError(false);

    if (!jwtToken) {
      setError("User not authenticated");
      return;
    }

    try {
      const response = await fetch(
        "https://apis.ccbp.in/insta-share/my-profile",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("API Failed");
      }

      const data = await response.json();
      setProfile(data.profile);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="mb-4 text-gray-600">Something went wrong</p>
        <button
          onClick={fetchProfile}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!profile) return null;

  const {
    user_name,
    profile_pic,
    followers_count,
    following_count,
    user_bio,
    posts,
    posts_count,
  } = profile;

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex gap-8 items-center">
          <img
            src={profile_pic}
            alt="profile"
            className="w-36 h-36 rounded-full object-cover"
          />

          <div>
            <h1 className="text-2xl font-semibold">{user_name}</h1>

            <div className="flex gap-6 mt-3">
              <p>
                <b>{posts_count}</b> posts
              </p>
              <p>
                <b>{followers_count}</b> followers
              </p>
              <p>
                <b>{following_count}</b> following
              </p>
            </div>

            <p className="mt-2 text-gray-600">{user_bio}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-10 mb-4">
          <BsGrid3X3 />
          <h2 className="font-semibold">Posts</h2>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {posts.map((post) => (
            <img
              key={post.id}
              src={post.image}
              alt="post"
              className="w-full h-64 object-cover"
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default MyProfile;
