import React from "react";
import assets from '../../assets/assets.js';
import styles from "./Contact.module.css";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>

      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={assets.emailIcon} alt="Email icon" />
          <a href="mailto:reeyachand14@gmail.com">reeyachand14@gmail.com</a>
        </li>

        <li className={styles.link}>
          <img src={assets.linkedinIcon} alt="LinkedIn icon" />
          <a href="https://linkedin.com/in/reeya-chand">linkedin.com/in/reeya-chand</a>
        </li>

        <li className={styles.link}>
          <img src={assets.githubIcon} alt="Github icon" />
          <a href="https://github.com/reeyachand14">github.com/reeyaChand</a>
        </li>
      </ul>
    </footer>
  );
};

export default Contact;
