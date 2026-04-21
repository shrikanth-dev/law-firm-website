import { motion } from "framer-motion";
import styles from "./AboutHero.module.css";
import FirmStory from "./FirmStory/index";
import CoreValues from "./CoreValues/index";
import Stats from "./Stats/index";
import Team from "./Team";
import Timeline from "./Timeline";
import Testimonials from "./Testimonials";
import CTA from "./CTA"

const AboutHero = () => {
  return (
    <>
    <section className={styles.hero}>

      {/* BACKGROUND IMAGE */}
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.tag}>ABOUT US</p>

          <h1>
            Committed to Justice <br />
            <span>Driven by Results</span>
          </h1>

          <p className={styles.subtext}>
            For over 15 years, our firm has been a trusted advocate for individuals
            and businesses, delivering results with integrity and precision.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryBtn}>
              Book Consultation
            </button>

            <button className={styles.secondaryBtn}>
              ▶ Watch Our Story
            </button>
          </div>

          {/* BADGE (NOW LEFT SIDE, INLINE) */}
          <div className={styles.badge}>
            <div>
              <h3>500+</h3>
              <p>Cases Won</p>
            </div>
            <div>
              <h3>1200+</h3>
              <p>Clients Served</p>
            </div>
            <div>
              <h3>15+</h3>
              <p>Years Experience</p>
            </div>
          </div>


        </motion.div>
        {/* FLOATING BADGE */}
          <div className={styles.Badge}>
            <p>1000+</p>
            <span>Trusted Clients</span>
          </div>
      </div>

    </section>
    <FirmStory />
    <CoreValues />
    < Stats />
    <Team />
    <Timeline />
    <Testimonials />
    <CTA />
    </>
  );
};

export default AboutHero;