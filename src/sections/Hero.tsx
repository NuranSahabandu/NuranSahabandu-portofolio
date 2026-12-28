import RouteMap from "@/components/RouteMap";
import { profile } from "@/content";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="name" className="hero">
      <div className="hero-text">
        <h1 id="name">
          Nuran <span>Sahabandu</span>
        </h1>
        <p>{profile.role}</p>
        <a className="button hero-cv" href={profile.cv} download>
          Download CV
        </a>
      </div>
      <RouteMap />
    </section>
  );
}
