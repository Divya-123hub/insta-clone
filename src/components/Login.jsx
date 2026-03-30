import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    const userDetails = {
      username,
      password,
    };

    try {
      const response = await fetch("/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userDetails),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error_msg);
      }

      if (response.ok) {
        Cookies.set("jwt_token", data.jwt_token, {
          expires: 7,
          secure: true,
          sameSite: "strict",
        });
        navigate("/home", { replace: true });
      }
    } catch (err) {
      setError("UserName or Password is invalid");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between">
        <div className="hidden md:flex w-1/2 justify-center">
          <img
            src="https://hobo.video/wp-content/uploads/2025/06/Untitled-design-4-1.jpg"
            alt="Insta Share Illustration"
            className="w-[480px]"
          />
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-full max-w-[380px] bg-white rounded-xl shadow-lg p-6 sm:p-8">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">◎</span>
              </div>
            </div>

            <h2 className="text-center font-semibold text-lg mb-6">
              Insta Share
            </h2>

            {error && (
              <p className="text-red-500 text-sm text-center mb-4">{error}</p>
            )}

            <div className="mb-4">
              <label className="block text-xs text-gray-500 mb-1">
                USERNAME
              </label>
              <input
                type="text"
                placeholder="Enter name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs text-gray-500 mb-1">
                PASSWORD
              </label>
              <input
                type="password"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-blue-500 text-white py-2 rounded-md font-medium hover:bg-blue-600 transition"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
