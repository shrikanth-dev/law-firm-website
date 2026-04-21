import styles from "./FeaturedPractice.module.css";

const FeaturedPractice = () => {
    return (
        <section className={styles.featured}>
            <div className={styles.image}></div>
            <div className={styles.content}>
                <p className={styles.tag}>FEATURED PRACTICE AREA</p>
                <h2>Corporate Law</h2>
                <p className={styles.description}>
                From business formation to complex litigation, we provide strategic
          legal counsel to help companies grow, protect their interests, and
          stay compliant.
                </p>
                <ul className={styles.list}>
                    <li>✔ Business Formation</li>
                    <li>✔ Contract Drafting & Review</li>
                    <li>✔ Regulatory Compliance</li>
                    <li>✔ Mergers & Acquisitions</li>
                    <li>✔ Shareholder Disputes</li>
                    <li>✔ Corporate Litigation</li>
                </ul>

                <button className={styles.cta}>
                    Request Consultation →
                </button>
            </div>
        </section>
    );
};

export default FeaturedPractice;