import React from "react";
import assets from "../../assets/assets.js";
import styles from "./About.module.css";

const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About Me</h2>

      <div className={styles.content}>
        <img
          src={assets.aboutImage}
          alt="Me sitting with a laptop"
          className={styles.aboutImage}
        />

        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={assets.cursorIcon} alt="Cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Frontend Developer</h3>
              <p>
                I'm learning frontend development and building responsive,
                user-friendly websites.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <img src={assets.serverIcon} alt="Server icon" />
            <div className={styles.aboutItemText}>
              <h3>Backend Developer</h3>
              <p>
                I am exploring backend development and practicing creating
                simple APIs.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <img src={assets.uiIcon} alt="UI icon" />
            <div className={styles.aboutItemText}>
              <h3>UI Designer</h3>
              <p>
                I am developing my UI design skills by creating clean layouts
                and experimenting with design systems.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default About;
