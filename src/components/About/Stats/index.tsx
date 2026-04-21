import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./Stats.module.css";

const statsData = [
  { value: 500, label: "Cases Won" },
  { value: 1200, label: "Happy Clients" },
  { value: 15, label: "Years Experience" },
  { value: 98, label: "Success Rate (%)" },
];

const Counter = ({ target }: { target: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return <h2>{count}+</h2>;
};

const Stats = () => {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {statsData.map((item, index) => (
          <motion.div
            key={index}
            className={styles.stat}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <Counter target={item.value} />
            <p>{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;