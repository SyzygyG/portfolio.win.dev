import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <p className="section-kicker">OFF ROUTE / 404</p>
      <h1>That stop is not on this line.</h1>
      <p>The address may have changed. Head back to the portfolio and browse the selected work.</p>
      <Link className="route-action" href="/">
        <span className="route-action__marker" aria-hidden="true" />
        Return to the start
      </Link>
    </main>
  );
}
