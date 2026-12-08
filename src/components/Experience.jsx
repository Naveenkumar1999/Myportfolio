import { Award, GraduationCap } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { certifications } from "../data";

export default function Experience() {
  return (
    <section className="section section-tinted" id="experience">
      <div className="section-shell">
        <SectionTitle eyebrow="CAREER & CREDENTIALS" title="Experience grounded in delivery." />
        <div className="timeline-layout">
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot" />
              <p className="timeline-date">DEC 2021 — PRESENT</p>
              <h3>Software Engineer</h3>
              <p className="timeline-company">Virtusa</p>
              <p className="muted">Working across Power Platform automation, application development, Copilot Studio agent experiences, and enterprise integrations.</p>
            </div>
          </div>
          <div className="credentials">
            <div className="credential-heading"><Award size={20} /><h3>Certifications</h3></div>
            {certifications.map((item, i) => <div className="credential-item" key={item}><span>0{i + 1}</span><p>{item}</p></div>)}
            <div className="credential-heading education-heading"><GraduationCap size={20} /><h3>Education</h3></div>
            <div className="credential-item"><span>2020</span><p>B.Tech / B.E. — Computer Science Engineering<br /><small>JNTUH College of Engineering, Jagtial</small></p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
