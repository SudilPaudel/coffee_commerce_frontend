"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const questions = {
  espresso: [
    { q: "How do you like to start?", options: [["I want guidance", "linea-touch"], ["I enjoy the ritual", "pour-studio"], ["Keep it simple", "compact-crema"]] },
    { q: "Do you drink milk drinks most days?", options: [["Yes, several", "barista-one"], ["Sometimes", "atelier-dual"], ["Mostly black coffee", "compact-crema"]] },
    { q: "How much bench space do you have?", options: [["A compact corner", "compact-crema"], ["A generous bench", "atelier-dual"], ["Room for a larger machine", "linea-touch"]] },
  ],
  oven: [
    { q: "What do you cook most?", options: [["Weeknight trays", "hearth-oven"], ["Crisp vegetables", "air-crisp"], ["Pizza", "pizza-stone"]] },
    { q: "How large is the household?", options: [["One or two", "hearth-compact"], ["Three or more", "hearth-oven"], ["We host often", "hearth-oven"]] },
  ],
  juice: [
    { q: "What do you make most?", options: [["Fresh juice", "cold-fountain"], ["Citrus only", "citrus-press"], ["Smoothies", "velvet-blender"]] },
    { q: "Do you prefer less preparation?", options: [["Yes", "cold-fountain"], ["I do not mind chopping", "velvet-blender"]] },
  ],
};

function Quiz() {
  const params = useSearchParams();
  const kind = questions[params.get("kind")] ? params.get("kind") : "espresso";
  const list = questions[kind];
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState([]);
  const result = useMemo(() => {
    if (picks.length < list.length) return "";
    const counts = {};
    picks.forEach((slug) => { counts[slug] = (counts[slug] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }, [picks, list.length]);

  return (
    <main className="wrap section">
      <div className="eyebrow">Finder</div>
      <h1>Find your perfect appliance</h1>
      {!result && (
        <div className="quiz">
          <p>{list[step].q}</p>
          {list[step].options.map(([label, slug]) => (
            <button
              key={label}
              className="btn"
              onClick={() => {
                setPicks((current) => [...current, slug]);
                setStep((value) => value + 1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {result && (
        <div>
          <p>Based on your answers, we would start with this piece.</p>
          <Link className="btn primary" href={`/product/${result}`}>See the recommendation</Link>
          <button className="btn" style={{ marginLeft: 8 }} onClick={() => { setStep(0); setPicks([]); }}>Start again</button>
        </div>
      )}
    </main>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<main className="wrap section"><p>Loading finder…</p></main>}>
      <Quiz />
    </Suspense>
  );
}
