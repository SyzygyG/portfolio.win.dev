import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <p className="instrument-label">404 / page not found</p>
      <h1>Nothing wired up here.</h1>
      <p>The address may have changed. Head back to the portfolio and browse the selected work.</p>
      <Link className="signal-button" href="/">Return to the portfolio <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
