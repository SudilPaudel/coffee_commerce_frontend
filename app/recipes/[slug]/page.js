"use client";

import { use, useEffect, useState } from "react";
import { api } from "../../../lib/api";

export default function RecipePage({ params }) {
  const { slug } = use(params);
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api(`/api/recipes/${slug}`).then((data) => setRecipe(data.recipe)).catch((err) => setError(err.message));
  }, [slug]);
  if (error) return <main className="wrap section"><p className="error">{error}</p></main>;
  if (!recipe) return <main className="wrap section"><p>Loading recipe…</p></main>;
  return (
    <main className="wrap section">
      <div className="eyebrow">{recipe.appliance} · {recipe.time} · Serves {recipe.servings}</div>
      <h1>{recipe.title}</h1>
      <img src={recipe.image} alt="" style={{ width: "100%", maxHeight: 460, objectFit: "cover", borderRadius: 28, margin: "18px 0" }} />
      <p className="lede">{recipe.body}</p>
      <h2>Ingredients</h2>
      <ul>{(recipe.ingredients || []).map((item) => <li key={item}>{item}</li>)}</ul>
      <h2>Method</h2>
      <ol>{(recipe.steps || []).map((item) => <li key={item}>{item}</li>)}</ol>
    </main>
  );
}
