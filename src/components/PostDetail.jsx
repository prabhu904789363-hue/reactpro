import React, { useState } from "react";

export default function PostDetail({
  post,
  onUpdate,
  onDelete,
}) {
  const [editMode, setEditMode] =
    useState(false);

  const [title, setTitle] =
    useState(post.title);

  const [content, setContent] =
    useState(post.content);

  const [status, setStatus] =
    useState(post.status);

  const handleSave = () => {
    onUpdate({
      ...post,
      title,
      content,
      status,
    });

    setEditMode(false);
  };

  return (
    <div className="detail">
      {editMode ? (
        <>
          <input
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <textarea
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option>Draft</option>
            <option>Published</option>
          </select>

          <button onClick={handleSave}>
            Save
          </button>
        </>
      ) : (
        <>
          <h2>{post.title}</h2>

          <p>{post.content}</p>

          <p>
            <strong>Status:</strong>{" "}
            {post.status}
          </p>

          <button
            onClick={() =>
              setEditMode(true)
            }
          >
            Edit
          </button>

          <button
            onClick={() =>
              onDelete(post.id)
            }
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}