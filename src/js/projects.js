import "../css/projects.css";
import { motion } from "framer-motion";
import { FADE_UP, STAGGER } from "../component/revealanimation.js";

export default function Projects() {
  return (
    <>
      <motion.section
        id="projects"
        variants={STAGGER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-200px" }}
      >
        <motion.div class="titleContent" variants={FADE_UP}>
          <div class="numberFormat">04.</div>
          <div class="aboutTitle">Projects</div>
        </motion.div>
        <div class="projectListContainer">
          <motion.div class="projectCard" variants={FADE_UP}>
            <div class="projectType">Personal Project</div>
            <div class="projectName">Finance Tracker</div>
            <div class="projectDesc">
              Built a responsive personal finance tracking web application using React and JavaScript,
              featuring an interactive dashboard for transaction management, income and expense tracking, category organization,
              and budget planning. Engineered a modular, component-based UI with customizable theme preferences,
              smooth multi-page navigation via React Router, and reliable client-side data persistence using localStorage.
              Managed version control on GitHub and deployed the live production build on Vercel.
            </div>
            <div class="knowledgeGain">
              <div class="knowledge">React js</div>
              <div class="knowledge">JavaScript</div>
              <div class="knowledge">React Rounter</div>
              <div class="knowledge">GitHub</div>
              <div class="knowledge">Vite</div>
              <div class="knowledge">Versel</div>
            </div>
            <a
              class="profileLink"
              href="https://financetracker-ivory.vercel.app/"
              target="_blank"
            >
              https://financetracker-ivory.vercel.app/
            </a>
          </motion.div>
          <motion.div class="projectCard" variants={FADE_UP}>
            <div class="projectType">Mini Project</div>
            <div class="projectName">Teaching Content for Students</div>
            <div class="projectDesc">
              Developed a responsive educational web application designed to
              improve the accessibility of learning materials for students,
              featuring intuitive user interfaces.
            </div>
            <div class="knowledgeGain">
              <div class="knowledge">HTML</div>
              <div class="knowledge">CSS</div>
              <div class="knowledge">Bootstrap</div>
              <div class="knowledge">PHP</div>
              <div class="knowledge">MySQL</div>
            </div>
          </motion.div>
          <motion.div class="projectCard" variants={FADE_UP}>
            <div class="projectType">Major Project</div>
            <div class="projectName">
              Disposal of Bio-Waste Management System
            </div>
            <div class="projectDesc">
              Built a comprehensive web-based tracking system to improve waste
              disposal monitoring and data organization through robust digital
              tracking features.
            </div>
            <div class="knowledgeGain">
              <div class="knowledge">HTML</div>
              <div class="knowledge">CSS</div>
              <div class="knowledge">JavaScript</div>
              <div class="knowledge">MySQL</div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
