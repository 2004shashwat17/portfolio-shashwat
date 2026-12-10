export default function VideosPage() {
  return (
    <main className="page-shell">
      <p className="kicker">Videos & demonstrations</p>
      <h1>Explaining complex ideas<br />with clarity.</h1>
      <p className="page-lead">Real YouTube URLs and demonstrations can be added as they become available.</p>
      <div className="content-grid">
        {["Product demos", "AI & GenAI", "System design", "Technical tutorials", "Product management", "Career journey"].map((category) => (
          <article className="content-card" key={category}>
            <span className="badge">Evidence pending</span>
            <h2>{category}</h2>
            <p>Video slot reserved. No unverified links or fabricated uploads are published.</p>
          </article>
        ))}
      </div>
    </main>
  );
}
