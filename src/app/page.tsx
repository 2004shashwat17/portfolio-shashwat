import Link from "next/link";
import { ArrowRight, Download, Network, Route, BriefcaseBusiness } from "lucide-react";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> AI &amp; TECHNOLOGY PRODUCT MANAGER</p>
          <h1>Building the future at the <span>intersection</span> of AI, technology &amp; business.</h1>
          <p className="hero-lead">I turn complex technology and business problems into meaningful digital products.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/journey">Explore My Journey <ArrowRight size={18} /></Link>
            <Link className="button secondary" href="/work">Explore My Work</Link>
            <Link className="text-button" href="/technology">Explore Technology <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-links">
            <a href="/resume.pdf" aria-label="Download resume"><Download size={16} /> Download Resume</a>
            <Link href="/contact">Contact Me</Link>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href="https://www.linkedin.com/in/buildwithshashwat/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <span className="social-mark">in</span><span>LinkedIn</span>
            </a>
            <a href="https://github.com/2004shashwat17" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <span className="social-mark">GH</span><span>GitHub</span>
            </a>
            <a href="https://x.com/clientalio" target="_blank" rel="noopener noreferrer" aria-label="X profile">
              <span className="social-mark">X</span><span>X</span>
            </a>
            <a href="https://www.youtube.com/@shashwatsaxena9628" target="_blank" rel="noopener noreferrer" aria-label="YouTube channel">
              <span className="social-mark">YT</span><span>YouTube</span>
            </a>
            <a href="https://www.reddit.com/user/Intelligent-Video-16/" target="_blank" rel="noopener noreferrer" aria-label="Reddit profile">
              <span className="social-mark">r/</span><span>Reddit</span>
            </a>
            <a href="https://codolio.com/profile/lpol5UMt" target="_blank" rel="noopener noreferrer" aria-label="Codolio profile">
              <span className="social-mark">Co</span><span>Codolio</span>
            </a>
          </div>
        </div>
        <div className="hero-system" aria-label="Career and technology system map">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="system-core"><span>AI</span></div>
          <div className="system-node node-one"><Route size={17} /><span>Journey</span></div>
          <div className="system-node node-two"><BriefcaseBusiness size={17} /><span>Product</span></div>
          <div className="system-node node-three"><Network size={17} /><span>Systems</span></div>
          <div className="system-caption"><span>2022</span><i /><strong>2027+</strong></div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Core capabilities">
        <div><span>01</span><strong>Product thinking</strong><p>Discovery to launch</p></div>
        <div><span>02</span><strong>Technical fluency</strong><p>Systems and software</p></div>
        <div><span>03</span><strong>AI exploration</strong><p>LLMs, RAG and agents</p></div>
        <div><span>04</span><strong>Business context</strong><p>MBA and market thinking</p></div>
      </section>

      <section className="section intro-section">
        <div className="section-heading">
          <p className="kicker">The story</p>
          <h2>From code to products.<br /><span>And from products to impact.</span></h2>
        </div>
        <div className="story-grid">
          <article className="story-card featured">
            <p className="card-index">01 / JOURNEY</p>
            <h3>Engineering foundations.<br />Product ambitions.</h3>
            <p>Follow the path from Computer Science fundamentals and software projects to product management and AI exploration.</p>
            <Link href="/journey">View career documentary <ArrowRight size={16} /></Link>
          </article>
          <article className="story-card">
            <p className="card-index">02 / WORK</p>
            <h3>Selected products</h3>
            <p>DropProof, Clientalio, ModelNest and ThreatAtlas AI.</p>
            <Link href="/work">Explore projects <ArrowRight size={16} /></Link>
          </article>
        </div>
      </section>

      <section className="section lab-preview">
        <div>
          <p className="kicker">Technology &amp; Systems Lab</p>
          <h2>Understanding the systems<br /><span>behind modern technology.</span></h2>
        </div>
        <div className="lab-flow" aria-label="Technology learning path">
          {["Software", "Systems", "Cloud", "AI", "RAG", "Agents"].map((item, index) => (
            <div className="lab-step" key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong></div>
          ))}
        </div>
        <Link className="button primary" href="/technology">Enter the Systems Lab <ArrowRight size={18} /></Link>
      </section>
    </main>
  );
}
