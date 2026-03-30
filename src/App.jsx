import Home from "./components/Home";
import Login from "./components/login";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyProfile from "./components/Profile";
import SearchResults from "./components/SearchResults";
import PostDetails from "./components/PostDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/post/:id" element={<PostDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
