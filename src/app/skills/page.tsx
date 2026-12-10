const groups = [
  ["Programming & Development", ["Python — project experience", "JavaScript — project experience", "Java — learning", "C++ — learning", "React / Next.js — hands-on", "Node.js / Express — project experience", "HTML / CSS — hands-on"]],
  ["Backend & Databases", ["REST APIs — working knowledge", "MongoDB / MySQL — project experience", "Microsoft SQL Server — working knowledge", "Authentication / OAuth / JWT — conceptual and practical exposure"]],
  ["AI & Generative AI", ["LLMs / Generative AI — actively exploring", "RAG / embeddings — project exploration", "Vector databases — conceptual understanding", "AI agents / tool calling — conceptual understanding", "Ollama / LiteLLM — project exploration"]],
  ["System Design", ["Scalable architecture — working knowledge", "Microservices — conceptual understanding", "Caching / queues — conceptual understanding", "Replication / sharding — conceptual understanding", "Fault tolerance — conceptual understanding"]],
  ["DevOps & Infrastructure", ["Docker — conceptual understanding", "Kubernetes — conceptual understanding", "Git / GitHub — hands-on", "CI/CD / GitHub Actions — conceptual understanding", "Linux / cloud — conceptual understanding"]],
  ["Automation & Product", ["Selenium / Playwright — hands-on", "Web scraping — hands-on", "API integrations — hands-on", "Product discovery / roadmaps — working experience", "Customer research / GTM — working experience"]],
] as const;

export default function SkillsPage() {
  return (
    <main className="page-shell">
      <p className="kicker">Technology overview</p>
      <h1>Skills with honest<br />proficiency context.</h1>
      <p className="page-lead">Every item is intended to be classified as hands-on, project exposure, working knowledge or conceptual understanding.</p>
      <div className="content-grid">
        {groups.map(([title, items]) => (
          <article className="content-card" key={title}>
            <h2>{title}</h2>
            {items.map((item) => <p key={item}>• {item}</p>)}
          </article>
        ))}
      </div>
    </main>
  );
}
