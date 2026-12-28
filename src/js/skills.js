import "../css/skills.css";
import { motion } from "framer-motion";
import { FADE_UP, STAGGER } from "../component/revealanimation.js";

export default function Skills() {
  return (
    <>
      <motion.section
        id="skills"
        variants={STAGGER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-200px" }}
      >
        <motion.div class="titleContent" variants={FADE_UP}>
          <div class="numberFormat">03.</div>
          <div class="aboutTitle">Technical Skills</div>
        </motion.div>
        <div class="skillsListContainer">
          <motion.div class="skillCard" variants={FADE_UP}>
            <div class="skillTitle">Front-End</div>
            <div class="skills">
              <div class="skill">HTML5</div>
              <div class="skill">CSS</div>
              <div class="skill">JavaScript</div>
              <div class="skill">Ionic</div>
              <div class="skill">Reactjs</div>
              <div class="skill">TypeScript</div>
              <div class="skill">Bootstrap</div>
              <div class="skill">Tailwind CSS</div>
              <div class="skill">REST API Integration</div>
            </div>
          </motion.div>
          <motion.div class="skillCard" variants={FADE_UP}>
            <div class="skillTitle">Backend</div>
            <div class="skills">
              <div class="skill">C#</div>
              <div class="skill">.NET Framework</div>
              <div class="skill">ASP .NET core</div>
            </div>
          </motion.div>
          <motion.div class="skillCard" variants={FADE_UP}>
            <div class="skillTitle">Database</div>
            <div class="skills">
              <div class="skill">MongoDB</div>
            </div>
          </motion.div>
          <motion.div class="skillCard" variants={FADE_UP}>
            <div class="skillTitle">Tools</div>
            <div class="skills">
              <div class="skill">Git</div>
              <div class="skill">GitHub</div>
              <div class="skill">Visual Studio</div>
            </div>
          </motion.div>
          <motion.div class="skillCard" variants={FADE_UP}>
            <div class="skillTitle">Concepts</div>
            <div class="skills">
              <div class="skill">Component-Based Architecture</div>
              <div class="skill">State Management</div>
              <div class="skill">Responsive Web Design</div>
              <div class="skill">DOM Manipulation</div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
