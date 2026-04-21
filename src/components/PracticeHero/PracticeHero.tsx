import styles from "./PracticeHero.module.css";

const PracticeHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <p className={styles.breadrumb}>Practice Areas</p>

        <h1>Practice Areas</h1>

        <p className={styles.subtitle}>Expert legal solutions across multiple domains</p>

      </div>
    </section>
  );
};

export default PracticeHero;
