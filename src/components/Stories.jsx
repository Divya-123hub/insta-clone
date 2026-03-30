import { useRef, useState, useEffect } from "react";
import Cookies from "js-cookie";

function Stories() {
  const scrollRef = useRef(null);
  const [stories, setStories] = useState([]);
  const [error, setError] = useState("");
  const [activeStory, setActiveStory] = useState(null);

  useEffect(() => {
    const fetchStories = async () => {
      const jwtToken = Cookies.get("jwt_token");

      if (!jwtToken) {
        setError("User not authenticated");
        return;
      }

      try {
        const response = await fetch("/insta-share/stories", {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed");
        }

        const data = await response.json();
        setStories(data.users_stories);
      } catch {
        setError("Unable to load stories");
      }
    };

    fetchStories();
  }, []);
  useEffect(() => {
    if (activeStory) {
      const timer = setTimeout(() => {
        setActiveStory(null);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [activeStory]);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (error) {
    return <div className="text-center text-red-500 py-6">{error}</div>;
  }

  return (
    <>
      <div className="w-full bg-white py-6">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <button
            onClick={() => scroll("left")}
            className="w-8 h-8 rounded-full bg-gray-200"
          >
            ‹
          </button>

          <div className="overflow-hidden flex-1">
            <div
              ref={scrollRef}
              className="flex overflow-x-hidden scroll-smooth"
            >
              {stories.map((story) => (
                <div
                  key={story.user_id}
                  className="flex flex-col items-center flex-[0_0_20%] cursor-pointer"
                  onClick={() => setActiveStory(story)}
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-500 to-yellow-400 p-[2px]">
                    <img
                      src={story.story_url}
                      alt={story.user_name}
                      className="w-full h-full rounded-full object-cover border-2 border-white"
                    />
                  </div>

                  <p className="text-xs mt-2 truncate text-center w-full">
                    {story.user_name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => scroll("right")}
            className="w-8 h-8 rounded-full bg-gray-200"
          >
            ›
          </button>
        </div>
      </div>

      {activeStory && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <button
            onClick={() => setActiveStory(null)}
            className="absolute top-4 right-4 text-white text-3xl z-50"
          >
            ✕
          </button>

          <div className="absolute top-4 left-4 flex items-center gap-2">
            <img
              src={activeStory.story_url}
              alt={activeStory.user_name}
              className="w-8 h-8 rounded-full object-cover border border-white"
            />
            <p className="text-white text-sm font-medium">
              {activeStory.user_name}
            </p>
          </div>

          <div className="flex items-center justify-center w-full h-full">
            <div className="w-[360px] h-[640px] flex items-center justify-center">
              <img
                src={activeStory.story_url}
                alt={activeStory.user_name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Stories;
