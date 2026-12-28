import "../css/experience.css";
import { motion } from "framer-motion";
import { FADE_UP, STAGGER } from "../component/revealanimation.js";

export default function Experience() {
  return (
    <>
      <motion.section
        id="experience"
        class="experienceContainer"
        variants={STAGGER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-200px" }}
      >
        <motion.div class="titleContent" variants={FADE_UP}>
          <div class="numberFormat">02.</div>
          <div class="aboutTitle">Experience</div>
        </motion.div>
        <div class="expContent">
          <div class="experiences">
            <motion.div class="joinDate" variants={FADE_UP}>
              Jun 2023 – Oct 2026
            </motion.div>
            <motion.div class="expInfo" variants={FADE_UP}>
              <ul class="roleDetails">
                <li class="roleInfo">
                  <div class="expRole">Software Development Engineer I</div>
                  <div class="company">Bytes Evolution Systems</div>
                </li>
                <ul>
                  <li>
                    <b>Cross-Platform Application Development:</b> Developed and maintained cross-platform mobile applications using JavaScript, HTML5, CSS3, and Ionic Framework.
                  </li>
                  <li>
                    <b>Responsive UI Development:</b> Implemented interactive and responsive user interfaces based on functional requirements and application design specifications.
                  </li>
                  <li>
                    <b>Audio Feature Development:</b> Developed audio-related application features, including karaoke lyric synchronization, audio recording functionality, and playback-based review.
                  </li>
                  <li>
                    <b>Karaoke Lyric Synchronization:</b> Implemented functionality for configuring song details, lyrics, vocal removal regions, and line-by-line lyric timing.
                  </li>
                  <li>
                    <b>REST API Integration:</b> Integrated frontend components with RESTful APIs developed using C# and ASP.NET Core, supporting data retrieval and application functionality.
                  </li>
                  <li>
                    <b>Application Debugging and Optimization:</b> Identified and resolved UI rendering issues, application bugs, and cross-platform compatibility problems to improve application stability and performance.
                  </li>
                  <li>
                    <b>Development and QA Collaboration:</b> Collaborated with development and QA teams throughout feature implementation, testing, maintenance, and release activities.
                  </li>
                </ul>
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
