"use client";

import { use, useEffect, useState } from "react";
import { api } from "../../../lib/api";

export default function JournalPost({ params }) {
  const { slug } = use(params);
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api(`/api/journal/${slug}`).then((data) => setPost(data.post)).catch((err) => setError(err.message));
  }, [slug]);
  if (error) return <main className="wrap section"><p className="error">{error}</p></main>;
  if (!post) return <main className="wrap section"><p>Loading story…</p></main>;
  return (
    <main className="wrap section">
      <h1>{post.title}</h1>
      <img src={post.image} alt="" style={{ width: "100%", maxHeight: 460, objectFit: "cover", borderRadius: 28, margin: "18px 0" }} />
      <div className="page-copy">{post.body}</div>
    </main>
  );
}
