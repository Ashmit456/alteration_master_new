import Reveal from "@/components/Reveal";

export default function NotFound() {
  return (
    <div className="container section">
      <Reveal as="h1" className="section-title">Page not found</Reveal>
      <p>The requested page does not exist.</p>
      <a className="button" href="/">Return home</a>
    </div>
  );
}
