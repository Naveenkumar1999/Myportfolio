import { Workflow, Cloud, Code2, Wrench } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { skills } from "../data";

const icons = [Workflow, Cloud, Code2, Wrench];

export default function Skills() {
  return (
    <section className="section section-tinted" id="skills">
      <div className="section-shell">
        <SectionTitle eyebrow="WHAT I WORK WITH" title="A toolkit for connected solutions." description="Technologies and platforms reflected in my professional experience." />
        <div className="skills-grid">
          {skills.map((group, i) => {
            const Icon = icons[i];
            return <article className="skill-card" key={group.group}>
              <div className="skill-icon"><Icon size={21} /></div>
              <h3>{group.group}</h3>
              <div className="tag-list">{group.items.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
