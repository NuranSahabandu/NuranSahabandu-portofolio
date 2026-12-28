import { profile } from "@/content";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section overflow-hidden bg-blue text-white">
      <div className="shell">
        <h2 id="contact-title" className="title title-close">
          Let&apos;s build something.
        </h2>
        <p className="mt-10">
          <a className="contact-email link-on-blue" href={`mailto:${profile.email}`}>
            {profile.email.split("@")[0]}
            <wbr />@{profile.email.split("@")[1]}
          </a>
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-2 text-2xl font-semibold">
          <li>
            <a className="link-on-blue inline-block py-2" href={profile.linkedin}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link-on-blue inline-block py-2" href={profile.github}>
              GitHub
            </a>
          </li>
          <li>
            <a className="link-on-blue inline-block py-2" href={profile.phoneHref}>
              {profile.phone}
            </a>
          </li>
          <li>
            <a className="link-on-blue inline-block py-2" href={profile.cv} download>
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
