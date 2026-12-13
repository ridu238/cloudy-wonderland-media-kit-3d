"use client";
import { motion } from "framer-motion";
import { profile } from "./profile";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

export default function Sections() {
  return (
    <>
      <section id="skills" className="sec">
        <motion.p className="eyebrow" {...reveal}>What I do</motion.p>
        <motion.h2 className="h-sec grad" {...reveal}>Full stack. Full story.</motion.h2>
        <div className="cards">
          {profile.skills.map((s, i) => (
            <motion.div key={s.title} className="card" {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }}>
              <h3>{s.title}</h3>
              <p className="body">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="numbers" className="sec sec--alt">
        <div className="stats">
          {profile.stats.map((s, i) => (
            <motion.div key={s.label} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }}>
              <div className="stat grad">{s.value}</div>
              <p className="body">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="sec sec--center">
        <motion.h2 className="h-hero grad" {...reveal}>Let’s build what’s next.</motion.h2>
        <motion.p className="lead" {...reveal}>Open for collaborations, sponsorships and new projects.</motion.p>
        <motion.div className="ctas" {...reveal}>
          <a href={`mailto:${profile.email}`} className="btn">{profile.email}</a>
        </motion.div>
        <div className="socials">
          {profile.socials.map((s) => <a key={s.label} href={s.href} className="link">{s.label}</a>)}
        </div>
      </section>

      <footer className="foot">© 2026 {profile.name}. All rights reserved.</footer>
    </>
  );
}
