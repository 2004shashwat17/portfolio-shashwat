import { TechnologyLab } from "@/components/technology-lab";

export default function TechnologyPage() {
  return (
    <main className="page-shell technology-page">
      <p className="kicker">Technology &amp; Systems Lab</p>
      <h1>Understanding the systems behind modern technology.</h1>
      <p className="page-lead">Explore how software, infrastructure, AI and integrations work — through simple visual explanations.</p>
      <TechnologyLab />
    </main>
  );
}
