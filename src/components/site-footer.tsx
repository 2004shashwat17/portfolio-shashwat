import Link from "next/link";
import { Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-name">Shashwat Saxena</p>
        <p className="footer-tagline">Building at the intersection of AI, technology &amp; business.</p>
      </div>
      <div className="footer-links">
        <Link href="/about">About</Link>
        <Link href="/work">Work</Link>
        <Link href="/technology">Technology Lab</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <div className="footer-social">
        <a href="mailto:hello@shashwatsaxena.com" aria-label="Email"><Mail size={18} /></a>
        <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
        <a href="https://github.com" aria-label="GitHub">gh</a>
      </div>
    </footer>
  );
}
