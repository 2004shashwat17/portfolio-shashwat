export default function ContactPage() {
  return (
    <main className="page-shell">
      <p className="kicker">Contact</p>
      <h1>Let&apos;s build meaningful<br />technology together.</h1>
      <p className="page-lead">For product opportunities, collaborations or technical conversations.</p>
      <div className="content-grid">
        <article className="content-card">
          <span className="badge">Email</span>
          <h2>hello@shashwatsaxena.com</h2>
          <p>This is a configurable placeholder until the final domain and mailbox are confirmed.</p>
        </article>
        <article className="content-card">
          <span className="badge">LinkedIn</span>
          <h2>Professional profile</h2>
          <p>Add the confirmed LinkedIn profile URL before publishing.</p>
        </article>
        <article className="content-card">
          <span className="badge">GitHub</span>
          <h2>Code and projects</h2>
          <p>Add the confirmed GitHub profile URL before publishing.</p>
        </article>
      </div>
    </main>
  );
}
