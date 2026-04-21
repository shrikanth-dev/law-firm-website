import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Michael Johnson",
    text: "The team handled my case with professionalism and achieved an incredible result. Highly recommended!",
  },
  {
    name: "Priya Sharma",
    text: "Clear communication and strong legal expertise. I felt supported throughout the entire process.",
  },
  {
    name: "David Lee",
    text: "They truly care about their clients. The outcome exceeded my expectations.",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>

        {/* HEADER */}
        <div className={styles.header}>
          <p className={styles.tag}>TESTIMONIALS</p>
          <h2>
            What Our <span>Clients Say</span>
          </h2>
        </div>

        {/* SLIDER */}
        <div className={styles.slider}>
          <motion.div
            key={index}
            className={styles.card}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className={styles.text}>
              “{testimonials[index].text}”
            </p>
            <h4>- {testimonials[index].name}</h4>
          </motion.div>
        </div>

        {/* DOTS */}
        <div className={styles.dots}>
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={i === index ? styles.active : ""}
              onClick={() => setIndex(i)}
            ></span>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;