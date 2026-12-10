import Link from "next/link";
import { ArrowRight } from "lucide-react";

const projects = [
  { name: "DropProof", category: "Logistics & AI", status: "Production + exploration", text: "Transportation management workflows, logistics AI exploration and vehicle allocation concepts.", role: "Associate Product Manager — planning, collaboration and product development." },
  { name: "Clientalio", category: "Testimonial SaaS", status: "Product in development", text: "Branded testimonial pages, Wall of Love and embeddable widgets for customer acquisition.", role: "Product planning and go-to-market contributions." },
  { name: "ModelNest", category: "Local-first AI", status: "Personal exploration", text: "A local-first AI platform concept using Ollama, LiteLLM, RAG and multi-model chat interfaces.", role: "Independent design and technical exploration." },
  { name: "ThreatAtlas AI", category: "Machine learning", status: "Prototype", text: "Malicious URL detection through Python, feature engineering and classification experiments.", role: "Independent project work." },
];

export default function WorkPage() {
  return (
    <main className="page-shell">
      <p className="kicker">Selected work</p>
      <h1>Products, prototypes<br />and practical learning.</h1>
      <p className="page-lead">Completed, in-progress and experimental work is labelled clearly to distinguish real implementation from exploration.</p>
      <div className="content-grid">
        {projects.map((project) => (
          <article className="content-card" key={project.name}>
            <span className="badge">{project.status}</span>
            <h2>{project.name}</h2>
            <p className="kicker">{project.category}</p>
            <p>{project.text}</p>
            <p><strong>My role:</strong> {project.role}</p>
            <Link href="/contact" className="text-button">Discuss this work <ArrowRight size={16} /></Link>
          </article>
        ))}
      </div>
    </main>
  );
}
