import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { profile } from "../data";

export default function Contact() {
  return (
    <section className="section section-shell contact-section" id="contact">
      <SectionTitle eyebrow="GET IN TOUCH" title="Have a project or opportunity in mind?" description="I'm happy to connect about Power Platform, automation, agentic workflows, and software engineering opportunities." />
      <div className="contact-panel">
        <div>
          <p className="card-label">LET'S START A CONVERSATION</p>
          <h3>Let's build something<br /><span>meaningful.</span></h3>
        </div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}<ArrowUpRight size={16} /></a>
          <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone size={18} />{profile.phone}<ArrowUpRight size={16} /></a>
          <div><MapPin size={18} />{profile.location}</div>
        </div>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed & built with React</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  );
}
