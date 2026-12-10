"use client";

import { useState } from "react";
import { Database, Globe2, Layers3, Cpu, Network, Boxes, Cloud, Bot, Workflow, Activity } from "lucide-react";

const concepts = [
  { id: "fullstack", name: "Full-stack development", icon: Layers3, nodes: ["Frontend", "REST API", "Backend", "Database", "Response"], detail: "A browser experience calls an API, application logic validates the request, data is persisted or retrieved, and a response returns to the frontend." },
  { id: "system", name: "System design", icon: Network, nodes: ["Users", "DNS", "CDN", "Load Balancer", "API Gateway", "App Servers", "Cache / Queue / DB", "Monitoring"], detail: "A scalable system separates traffic entry, application execution, data access and observability. Components are selected as requirements and traffic grow." },
  { id: "docker", name: "Docker", icon: Boxes, nodes: ["App + dependencies", "Dockerfile", "Image", "Container", "Running app"], detail: "Containers package an application and its dependencies into a repeatable runtime unit. Docker does not by itself manage clusters or large-scale scheduling." },
  { id: "kubernetes", name: "Kubernetes", icon: Activity, nodes: ["User request", "Ingress", "Service", "Pods", "Containers"], detail: "Kubernetes orchestrates containers across nodes, routes traffic, restarts failed pods and supports controlled rolling deployments." },
  { id: "cloud", name: "Cloud & DevOps", icon: Cloud, nodes: ["Developer", "GitHub", "CI", "Test", "Registry", "Deploy", "Monitor"], detail: "Source changes trigger automated build and test steps, produce deployable artifacts and move them through controlled environments." },
  { id: "llm", name: "Generative AI", icon: Cpu, nodes: ["Input", "Tokenisation", "Embeddings", "Transformer", "Prediction", "Response"], detail: "An LLM converts text to tokens, processes context through learned model parameters, predicts likely next tokens and decodes the result." },
  { id: "rag", name: "Retrieval-Augmented Generation", icon: Database, nodes: ["Documents", "Chunks", "Embeddings", "Vector DB", "Query", "Retrieved context", "LLM", "Answer"], detail: "RAG retrieves relevant source context and adds it to the model prompt, helping answers stay grounded in supplied documents." },
  { id: "agents", name: "AI agents", icon: Bot, nodes: ["Goal", "Plan", "Tool selection", "API / DB", "Tool result", "Final response"], detail: "An agent uses model reasoning to plan steps, call permitted tools and process results. Human approval remains important for consequential actions." },
  { id: "ml", name: "Machine learning", icon: Workflow, nodes: ["Data", "Clean", "Features", "Train / validate", "Evaluate", "Predict", "Monitor"], detail: "Machine-learning systems convert historical data into learned patterns. Quality depends on representative data, thoughtful evaluation and ongoing monitoring." },
  { id: "api", name: "API integrations", icon: Globe2, nodes: ["Client", "Gateway", "Authentication", "Service", "Third-party API", "Response"], detail: "APIs create defined boundaries between systems. Integrations require authentication, validation, retry policies, idempotency and useful error handling." },
];

export function TechnologyLab() {
  const [selected, setSelected] = useState(concepts[1]);
  const [traffic, setTraffic] = useState("10,000 concurrent");
  const Icon = selected.icon;

  return (
    <div className="lab-layout">
      <aside className="lab-menu" aria-label="Technology topics">
        {concepts.map((concept) => {
          const MenuIcon = concept.icon;
          return (
            <button type="button" key={concept.id} className={selected.id === concept.id ? "active" : ""} onClick={() => setSelected(concept)}>
              <MenuIcon size={17} /><span>{concept.name}</span>
            </button>
          );
        })}
      </aside>
      <section className="lab-workspace">
        <div className="lab-toolbar">
          <div>
            <p className="kicker">Interactive explanation</p>
            <h2><Icon size={24} /> {selected.name}</h2>
          </div>
          {selected.id === "system" && (
            <select value={traffic} onChange={(event) => setTraffic(event.target.value)} aria-label="Traffic load">
              <option>1,000 concurrent</option>
              <option>10,000 concurrent</option>
              <option>100,000 concurrent</option>
              <option>1 million users</option>
            </select>
          )}
        </div>
        {selected.id === "system" && (
          <div className="traffic-note">
            <strong>{traffic}</strong>
            <span>{traffic === "1 million users" ? "Illustrative: registered users and simultaneous users are different." : "Illustrative traffic level — not a benchmark or capacity claim."}</span>
          </div>
        )}
        <div className={`diagram diagram-${selected.id}`}>
          {selected.nodes.map((node, index) => (
            <div className="diagram-node" key={node}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{node}</strong>
              {index < selected.nodes.length - 1 && <i aria-hidden="true" />}
            </div>
          ))}
        </div>
        <article className="lab-explanation">
          <p>{selected.detail}</p>
          <div className="lab-meta">
            <div><span>Why it matters</span><strong>Turn abstract architecture into understandable product decisions.</strong></div>
            {selected.id === "system" && <div><span>Failure mode</span><strong>Add redundancy, failover and clear observability.</strong></div>}
            {selected.id === "llm" && <div><span>Important</span><strong>Training and inference are separate stages.</strong></div>}
            {selected.id === "rag" && <div><span>Ordinary chat</span><strong>Relies mainly on model context; RAG adds retrieved sources.</strong></div>}
          </div>
        </article>
      </section>
    </div>
  );
}
