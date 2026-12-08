import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { profile } from "../data";

export default function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO PROFESSIONAL CONNECTIONS</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>{profile.name}<span className="accent">.</span></h1>
          <h2>Building smarter workflows with <span>Power Platform</span>.</h2>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="your-existing-button-class" href="/Myportfolio/resume.pdf" download="Naveen-Kumar-Resume.pdf">
              <Download size={17} /> Download resume
            </a>
          </div>
          <div className="hero-meta">
            <span><b>05</b> Years experience</span>
            <span><b>04</b> Featured projects</span>
            <span><b>PL-400</b> Certified</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="profile-card">
            <img className="profile-photo" src={`${import.meta.env.BASE_URL}profile.webp`} alt="Naveen Kumar - Power Platform Developer" />
            <div className="profile-card-bottom">
              <span>POWER PLATFORM DEVELOPER</span>
              <Sparkles size={18} />
            </div>
          </div>
          <div className="floating-tag tag-top">Power Automate</div>
          <div className="floating-tag tag-bottom">Copilot Studio ✦</div>
          <div className="visual-caption">AUTOMATE · INNOVATE · DELIVER</div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
    </section>
  );
}
