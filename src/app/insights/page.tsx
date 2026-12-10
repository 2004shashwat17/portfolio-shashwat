const articles = [
  ["How an LLM processes a prompt", "Draft"],
  ["How RAG works", "Draft"],
  ["Designing for one million users", "Draft"],
  ["Docker vs Kubernetes", "Draft"],
  ["How AI agents use tools", "Draft"],
  ["What makes an AI product successful?", "Draft"],
];

export default function InsightsPage() {
  return (
    <main className="page-shell">
      <p className="kicker">Insights</p>
      <h1>Ideas on products, AI<br />and modern technology.</h1>
      <p className="page-lead">Topics currently being developed. These are drafts and should not be represented as published articles.</p>
      <div className="content-grid">
        {articles.map(([title, status]) => (
          <article className="content-card" key={title}>
            <span className="badge">{status}</span>
            <h2>{title}</h2>
            <p>Working article topic — content and evidence pending.</p>
          </article>
        ))}
      </div>
    </main>
  );
}
