import React from "react";
import assets from '../../assets/assets.js';
import styles from "./Hero.module.css";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Riya</h1>
        <p className={styles.description}>
          A learning full-stack developer, eager to grow and build efficient,
          smooth-running applications.
        </p>

        <a href="mailto:reeyachand14@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>

       <img src={assets.myimg} alt="heroimage" className={styles.myimg}/>
        <div className={styles.topBlur}></div>
        <div className={styles.bottomBlur}></div>
    </section>
  )
}

export default Hero;
