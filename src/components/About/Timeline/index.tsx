import { motion } from "framer-motion";
import styles from "./Timeline.module.css";

const timelineData = [
  {
    year: "2010",
    title: "Firm Founded",
    desc: "Started with a vision to deliver justice with integrity.",
  },
  {
    year: "2015",
    title: "Expanded Practice",
    desc: "Added corporate and civil law services.",
  },
  {
    year: "2020",
    title: "1000+ Clients",
    desc: "Built long-term trust with clients across industries.",
  },
  {
    year: "2025",
    title: "Industry Recognition",
    desc: "Awarded for excellence in legal services.",
  },
];

const Timeline = () => {
  return (
    <section className={styles.timeline}>
      <div className={styles.container}>

        {/* HEADER */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className={styles.tag}>OUR JOURNEY</p>
          <h2>
            Our <span>Experience</span>
          </h2>
        </motion.div>

        {/* TIMELINE */}
        <div className={styles.line}></div>

        <div className={styles.timelineItems}>
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              className={`${styles.item} ${
                index % 2 === 0 ? styles.left : styles.right
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className={styles.content}>
                <span className={styles.year}>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Timeline;