import { motion } from "framer-motion";
import { FaBalanceScale, FaUserTie, FaGavel, FaHandshake } from "react-icons/fa";
import styles from "./CoreValues.module.css";

const values = [
  {
    icon: <FaBalanceScale />,
    title: "Integrity",
    desc: "We uphold the highest ethical standards in every case we handle.",
  },
  {
    icon: <FaUserTie />,
    title: "Client Commitment",
    desc: "Our clients are at the center of everything we do.",
  },
  {
    icon: <FaGavel />,
    title: "Expertise",
    desc: "Decades of combined legal experience across multiple domains.",
  },
  {
    icon: <FaHandshake />,
    title: "Transparency",
    desc: "Clear communication and honest guidance at every step.",
  },
];

const CoreValues = () => {
  return (
    <section className={styles.values}>
      <div className={styles.container}>

        {/* HEADER */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className={styles.tag}>WHY CHOOSE US</p>
          <h2>
            Our Core <span>Values</span>
          </h2>
        </motion.div>

        {/* CARDS */}
        <div className={styles.grid}>
          {values.map((item, index) => (
            <motion.div
              key={index}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className={styles.icon}>{item.icon}</div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CoreValues;