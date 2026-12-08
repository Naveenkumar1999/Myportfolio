import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { projects } from "../data";

export default function Projects() {
  return (
    <section className="section section-shell" id="projects">
      <SectionTitle eyebrow="SELECTED WORK" title="Projects built to make work flow better." description="A selection of automation, agentic workflow, application, and API development work from my experience." />
      <div className="projects-list">
        {projects.map(project => <article className="project-card" key={project.number}>
          <div className="project-top">
            <span className="project-number">{project.number}</span>
            <span className="project-category">{project.category}</span>
          </div>
          <div className="project-content">
            <div>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-highlights">
                {project.highlights.map(item => <li key={item}><CheckCircle2 size={16} />{item}</li>)}
              </ul>
            </div>
            <aside className="project-aside">
              <span className="card-label">OUTCOME / FOCUS</span>
              <p className="project-impact">{project.impact}</p>
              <span className="card-label stack-label">TECH STACK</span>
              <div className="tag-list">{project.stack.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div>
            </aside>
          </div>
        </article>)}
      </div>
    </section>
  );
}
