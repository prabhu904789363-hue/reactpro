import React, { useState } from "react";

export default function PostForm({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("Draft");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content) return;

    addPost({
      title,
      content,
      status,
    });

    setTitle("");
    setContent("");
    setStatus("Draft");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Create Blog Post</h2>

      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Draft</option>
        <option>Published</option>
      </select>

      <button type="submit">Add Post</button>
    </form>
  );
}