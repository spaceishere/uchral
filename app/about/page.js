import Link from "next/link";

export default function About() {
  return (
    <div className="p-6">
      <nav className="flex gap-4 mb-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>

      <h1>About Page</h1>
      <p>This is about page</p>
    </div>
  );
}
