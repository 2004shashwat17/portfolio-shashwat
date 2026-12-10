export default function AboutPage() {
  return (
    <main className="page-shell">
      <p className="kicker">About</p>
      <h1>Business intuition.<br />Technical foundation.</h1>
      <p className="page-lead">I am an Associate Product Manager with a Computer Science background, focused on building clear, useful technology products and communicating complex systems simply.</p>
      <div className="content-grid">
        <article className="content-card">
          <span className="badge">Education</span>
          <h2>B.Tech CSE</h2>
          <p>Bennett University · Started September 2022</p>
        </article>
        <article className="content-card">
          <span className="badge">MBA · In progress</span>
          <h2>Golden Gate University</h2>
          <p>Online MBA through upGrad · Started September 1, 2026 · Expected October 2027</p>
        </article>
        <article className="content-card">
          <span className="badge">Experience</span>
          <h2>Product + Engineering</h2>
          <p>BWays Techno Solution · Enalytechs Solutions LLP · Teachnook</p>
        </article>
      </div>
    </main>
  );
}
