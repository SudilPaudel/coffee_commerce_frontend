"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../../lib/api";

export default function JournalPage() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    api("/api/journal").then((data) => setPosts(data.posts || []));
  }, []);
  return (
    <main className="wrap section">
      <div className="eyebrow">Journal</div>
      <h1>Notes from the bench</h1>
      <div className="recipe-grid">
        {posts.map((post) => (
          <Link className="cat-card" key={post.slug} href={`/journal/${post.slug}`}>
            <img src={post.image} alt="" />
            <div className="card-body">
              <h3>{post.title}</h3>
              <p className="muted">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
