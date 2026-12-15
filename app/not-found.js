import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap section">
      <h1>This page has moved on</h1>
      <p>The page you asked for is not in the collection.</p>
      <Link className="btn" href="/">Return home</Link>
    </main>
  );
}
