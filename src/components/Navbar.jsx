import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import Cookies from "js-cookie";

function Navbar() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const logoutBtn = () => {
    Cookies.remove("jwt_token");
    navigate("/", { replace: true });
  };

  const handleSearch = () => {
    if (searchText.trim() === "") return;
    navigate(`/search?query=${searchText}`);
    setSearchText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center">
            <span className="text-blue-500 text-2xl font-bold">◎</span>
          </div>
          <h1 className="text-lg font-semibold">Insta Share</h1>
        </div>

        {/* Search */}
        <div className="flex items-center bg-gray-100 rounded-md px-3 py-1 w-[260px]">
          <input
            type="text"
            placeholder="Search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-transparent outline-none text-sm w-full"
          />
          <button onClick={handleSearch} className="text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </button>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/home"
            className="text-gray-700 text-sm font-medium hover:text-blue-500"
          >
            Home
          </Link>
          <Link
            to="/profile"
            className="text-gray-700 text-sm font-medium hover:text-blue-500"
          >
            Profile
          </Link>
          <button
            className="bg-blue-500 text-white text-sm px-4 py-1.5 rounded-md hover:bg-blue-600"
            onClick={logoutBtn}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
