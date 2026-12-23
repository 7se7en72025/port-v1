import Link from "next/link";

export default function NotFound() {
  return (
    <header className="head">
      <h1>This page doesn’t exist</h1>
      <p>The link may be old. <Link href="/">Go to the home page</Link>.</p>
    </header>
  );
}
