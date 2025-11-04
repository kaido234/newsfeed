import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Dave Vincent Isip",
      content: "Guitar",
      image:
        "https://www.washburn.com/wp-content/uploads/2018/06/AG70CE-FRONT.png",
      createdAt: new Date().toLocaleString(),
    },
    {
      id: 2,
      author: "Marcus macoy marki",
      content: "GOWJOW",
      image:
        "https://static0.cbrimages.com/wordpress/wp-content/uploads/2024/04/gojo-jjk-abilities-2.jpg?q=70&fit=crop&w=1232&h=693&dpr=1",
      createdAt: new Date().toLocaleString(),
    },
  ]);

  const handlePost = (e) => {
    e.preventDefault();

    if (!author.trim() || !content.trim()) {
      alert("Please fill in both Author and Content!");
      return;
    }

    const newPost = {
      id: Date.now(),
      author,
      content,
      image,
      createdAt: new Date().toLocaleString(),
    };

    setPosts([newPost, ...posts]);
    setAuthor("");
    setContent("");
    setImage("");
  };

  return (
    <div className="app">
      <h1>News Feed</h1>

      {/* Post Form */}
      <form className="form" onSubmit={handlePost}>
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>

      {/* Feed */}
      <div className="feed">
        {posts.map((post) => (
          <div className="card" key={post.id}>
            <p className="author">{post.author}</p>
            <p className="content">{post.content}</p>
            {post.image && <img src={post.image} alt="Post" />}
            <p className="timestamp">Created At: {post.createdAt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
