"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  FileImage,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { careerMilestones } from "@/data/career-milestones";

const CareerCharacterScene = dynamic(
  () => import("@/components/career-character-scene").then((module) => module.CareerCharacterScene),
  { ssr: false, loading: () => <div className="career-character-loading" aria-hidden="true" /> },
);

const motionPreferenceQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(motionPreferenceQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia(motionPreferenceQuery).matches;
}

function getServerMotionPreference() {
  return false;
}

export function CareerTimeline() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [walking, setWalking] = useState(false);
  const [evidenceOpen, setEvidenceOpen] = useState(false);
  const [vertical, setVertical] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );
  const walkingTimer = useRef<number | null>(null);
  const evidenceTrigger = useRef<HTMLButtonElement>(null);
  const evidenceCloseButton = useRef<HTMLButtonElement>(null);
  const evidenceWasOpen = useRef(false);
  const milestone = careerMilestones[active];

  const goTo = useCallback((index: number) => {
    const destination = Math.max(0, Math.min(index, careerMilestones.length - 1));
    setActive(destination);
    if (destination === careerMilestones.length - 1) setPlaying(false);
    setWalking(!reducedMotion);
    if (walkingTimer.current) window.clearTimeout(walkingTimer.current);
    walkingTimer.current = window.setTimeout(() => setWalking(false), reducedMotion ? 0 : 1250);
  }, [reducedMotion]);

  useEffect(() => () => {
    if (walkingTimer.current) window.clearTimeout(walkingTimer.current);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 700px)");
    const updateOrientation = () => setVertical(mediaQuery.matches);
    updateOrientation();
    mediaQuery.addEventListener("change", updateOrientation);
    return () => mediaQuery.removeEventListener("change", updateOrientation);
  }, []);

  useEffect(() => {
    if (!playing || active >= careerMilestones.length - 1) return;
    const timer = window.setTimeout(() => goTo(active + 1), 3400);
    return () => window.clearTimeout(timer);
  }, [active, goTo, playing]);

  useEffect(() => {
    if (!evidenceOpen) {
      if (evidenceWasOpen.current) evidenceTrigger.current?.focus();
      evidenceWasOpen.current = false;
      return;
    }

    evidenceWasOpen.current = true;
    evidenceCloseButton.current?.focus();
    const dialog = evidenceCloseButton.current?.closest(".career-evidence-dialog");
    const closeOnKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEvidenceOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>("button, a[href], summary, [tabindex]:not([tabindex='-1'])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", closeOnKeyboard);
    return () => window.removeEventListener("keydown", closeOnKeyboard);
  }, [evidenceOpen]);

  const playLabel = playing
    ? "Pause journey"
    : active === 0
      ? "Play journey"
      : active === careerMilestones.length - 1
        ? "Play journey again"
        : "Resume journey";

  const toggleJourney = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (active === careerMilestones.length - 1) goTo(0);
    setPlaying(true);
  };

  const openEvidence = () => {
    evidenceTrigger.current?.blur();
    setEvidenceOpen(true);
  };

  return (
    <section className={`career ${reducedMotion ? "career-reduced-motion" : ""}`} aria-label="Interactive career timeline">
      <div className="career-controls" aria-label="Journey controls">
        <button className="career-primary-control" type="button" onClick={toggleJourney}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playLabel}
        </button>
        <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0}>
          <ArrowLeft size={16} /> Previous
        </button>
        <button type="button" onClick={() => goTo(active + 1)} disabled={active === careerMilestones.length - 1}>
          Next <ArrowRight size={16} />
        </button>
        <button type="button" onClick={() => { setPlaying(false); goTo(0); }}>
          <RotateCcw size={15} /> Replay
        </button>
        <button className="career-skip-control" type="button" onClick={() => goTo(careerMilestones.length - 1)}>
          <SkipForward size={15} /> Skip animation
        </button>
      </div>

      <div
        className="career-scene"
        aria-label={`Character at the ${milestone.year} milestone`}
        style={{ "--career-progress": `${(active / (careerMilestones.length - 1)) * 100}%` } as CSSProperties & { "--career-progress": string }}
      >
        <div className="career-scene-glow" key={milestone.year} />
        <div className="career-scene-track" aria-hidden="true"><span /></div>
        <CareerCharacterScene
          progress={active / (careerMilestones.length - 1)}
          walking={walking}
          reducedMotion={reducedMotion}
          vertical={vertical}
        />
        <span className="career-scene-caption">A journey in progress</span>
      </div>

      <nav className="career-markers" aria-label="Select a career year">
        {careerMilestones.map((chapter, index) => (
          <button
            type="button"
            key={chapter.year}
            className={index === active ? "active" : index < active ? "complete" : ""}
            aria-current={index === active ? "step" : undefined}
            aria-label={`Show ${chapter.year}: ${chapter.title}`}
            onClick={() => { setPlaying(false); goTo(index); }}
          >
            <span className="career-marker-year">{chapter.year}</span>
            <i aria-hidden="true" />
            <span className="career-marker-title">{chapter.title}</span>
          </button>
        ))}
      </nav>

      <div className="career-card-wrap" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={milestone.year}
            className={`career-card ${active === careerMilestones.length - 1 ? "career-future-card" : ""}`}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.32, ease: "easeOut" }}
          >
            <div className="career-card-main">
              <div className="career-card-heading">
                <div>
                  <p className="card-index">CHAPTER {String(active + 1).padStart(2, "0")} / {milestone.year}</p>
                  <span className="badge">{milestone.status}</span>
                  <h2>{milestone.title}</h2>
                </div>
                <strong className="career-card-year">{milestone.year}</strong>
              </div>
              {active === careerMilestones.length - 1 && <p className="career-future-eyebrow">The future vision</p>}
              <p className="career-story">{milestone.story}</p>

              {active === careerMilestones.length - 1 ? (
                <div className="career-future-quote">
                  <p>THE JOURNEY IS STILL BEING WRITTEN.</p>
                  <span>Building intelligent products. Exploring new possibilities. Working towards leading technology and AI teams internationally.</span>
                </div>
              ) : (
                <div className="career-highlights">
                  {milestone.highlights.slice(0, 3).map((highlight) => <p key={highlight}>{highlight}</p>)}
                </div>
              )}
              <div className="career-card-actions">
                <button ref={evidenceTrigger} className="career-evidence-button" type="button" onClick={openEvidence}>
                  <FileImage size={16} /> Explore evidence <ArrowRight size={15} />
                </button>
                <details className="career-details">
                  <summary>More details</summary>
                  <div className="career-details-content">
                    {milestone.highlights.length > 3 && <div><h3>Additional milestones</h3><ul>{milestone.highlights.slice(3).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>}
                    {milestone.projects.length > 0 && <div><h3>Projects</h3><ul>{milestone.projects.map((project) => <li key={project}>{project}</li>)}</ul></div>}
                    <div><h3>Skills &amp; focus</h3><ul>{milestone.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
                  </div>
                </details>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {evidenceOpen && (
        <div className="career-evidence-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setEvidenceOpen(false);
        }}>
          <section className="career-evidence-dialog" role="dialog" aria-modal="true" aria-labelledby="career-evidence-title">
            <div className="career-evidence-heading">
              <div>
                <p className="card-index">EVIDENCE / {milestone.year}</p>
                <h2 id="career-evidence-title">{milestone.title}</h2>
              </div>
              <button ref={evidenceCloseButton} type="button" onClick={() => setEvidenceOpen(false)} aria-label="Close evidence panel"><X size={20} /></button>
            </div>
            <p className="career-evidence-note">Evidence slots are ready for real assets. No certificates, screenshots or links have been fabricated.</p>
            <div className="career-evidence-grid">
              {milestone.evidence.map((item) => (
                <article className="career-evidence-slot" key={item}>
                  <FileImage size={22} />
                  <span>Asset pending</span>
                  <strong>{item}</strong>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
