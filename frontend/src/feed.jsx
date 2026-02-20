import { useEffect, useState } from "react";
import axios from "axios";
import Post from "./Post.jsx";

function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/posts").then(res => setPosts(res.data));
  }, []);

  return (
    <div>
      {posts.map((p, i) => (
        <Post key={i} post={p} />
      ))}
    </div>
  );
}

export default Feed;