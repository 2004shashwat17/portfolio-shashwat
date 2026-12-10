import { CareerTimeline } from "@/components/career-timeline";

export default function JourneyPage() {
  return (
    <main className="page-shell journey-page">
      <p className="kicker">Career documentary</p>
      <h1>My journey</h1>
      <p className="page-lead">A continuous story of learning, building, engineering, product thinking and future ambition.</p>
      <CareerTimeline />
    </main>
  );
}
