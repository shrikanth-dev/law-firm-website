import { motion } from "framer-motion";
import styles from "./FirmStory.module.css";

const FirmStory = () => {
  return (
    <section className={styles.story}>
      <div className={styles.container}>

        {/* IMAGE SIDE */}
        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070" alt="Law Office" />

          {/* FLOATING CARD */}
          <div className={styles.card}>
            <h3>Our Mission</h3>
            <p>
              To deliver justice with integrity, precision, and unwavering
              dedication to every client we serve.
            </p>
          </div>
        </motion.div>

        {/* TEXT SIDE */}
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className={styles.tag}>OUR STORY</p>

          <h2>
            A Legacy of Trust & <span>Legal Excellence</span>
          </h2>

          <p className={styles.text}>
            Founded over a decade ago, our firm has consistently delivered
            exceptional legal solutions tailored to each client's unique needs.
            Our attorneys bring deep expertise across multiple practice areas.
          </p>

          <p className={styles.text}>
            We believe in building long-term relationships based on trust,
            transparency, and results. Every case we handle reflects our
            commitment to excellence.
          </p>

          <button className={styles.btn}>
            Learn More About Us
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default FirmStory;