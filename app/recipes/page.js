"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../../lib/api";

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  useEffect(() => {
    api("/api/recipes").then((data) => setRecipes(data.recipes || []));
  }, []);
  return (
    <main className="wrap section">
      <div className="eyebrow">Kitchen notes</div>
      <h1>Recipes</h1>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <Link className="cat-card" key={recipe.slug} href={`/recipes/${recipe.slug}`}>
            <img src={recipe.image} alt="" />
            <div className="card-body">
              <div className="eyebrow">{recipe.appliance}</div>
              <h3>{recipe.title}</h3>
              <p className="muted">{recipe.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
