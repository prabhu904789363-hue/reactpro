import React from "react";

export default function PostList({
  posts,
  onSelect,
  onDelete,
}) {
  return (
    <div className="list">
      <h2>All Posts</h2>

      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            className="post-item"
          >
            <h3>{post.title}</h3>

            <p>Status: {post.status}</p>

            <button
              onClick={() => onSelect(post)}
            >
              View
            </button>

            <button
              onClick={() => onDelete(post.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}