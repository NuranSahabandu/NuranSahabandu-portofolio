import BranchLines from "@/components/BranchLines";
import { profile } from "@/content";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="name" className="hero">
      <div className="hero-text">
        <h1 id="name">
          Nuran <span>Sahabandu</span>
        </h1>
        <p>{profile.role}</p>
        <div className="hero-actions">
          <a className="button" href={profile.cv} download>
            Download CV
          </a>
          <a className="link hero-email" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
      </div>
      <BranchLines />
    </section>
  );
}
