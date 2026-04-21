import { motion } from "framer-motion";
import styles from "./CTA.module.css";

const CTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>
            Need Legal Assistance? <br />
            <span>We’re Here to Help</span>
          </h2>

          <p>
            Schedule a consultation with our experienced attorneys and take the
            first step toward resolving your legal matters.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryBtn}>
              Book Consultation
            </button>

            <button className={styles.secondaryBtn}>
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;