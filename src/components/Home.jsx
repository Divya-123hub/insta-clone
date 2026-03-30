import { Link } from "react-router-dom";
import Stories from "./Stories";
import Post from "./Post";
import Navbar from "./Navbar";

function Home() {
  return (
    <>
      <Navbar />
      <Stories />
      <Post />
      
    </>
  );
}
export default Home;
