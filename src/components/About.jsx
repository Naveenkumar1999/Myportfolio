import { MapPin, BriefcaseBusiness, Code2 } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { profile, education, achievements } from "../data";

export default function About() {
  return (
    <section className="section section-shell" id="about">
      <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Turning business challenges into practical solutions." />
      <div className="about-grid">
        <div className="about-main">
          <p className="about-lead">{profile.summary}</p>
          <p className="muted">I work across the solution lifecycle — understanding business needs, designing workflows, developing apps and integrations, and refining solutions through testing and feedback.</p>
          <div className="about-facts">
            <div><MapPin size={18} /><span>{profile.location}</span></div>
            <div><BriefcaseBusiness size={18} /><span>{profile.experience} of experience</span></div>
            <div><Code2 size={18} /><span>Software Engineer at Virtusa</span></div>
          </div>
        </div>
        <div className="about-side">
          <div className="info-card">
            <span className="card-label">EDUCATION</span>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <span className="small-chip">{education.year}</span>
          </div>
          <div className="info-card">
            <span className="card-label">RECOGNITION</span>
            {achievements.map(item => <p className="achievement" key={item}>✦ {item}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
