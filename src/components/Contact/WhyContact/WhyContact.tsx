import styles from "./WhyContact.module.css";
import { FaCheckCircle } from "react-icons/fa";

const points = [
    "15+ Years of Legal Experience",
    "500+ Successfully Resolved Cases",
    "100% Confidential Consultation",
    "Fast & Reliable Response",
];

const WhyContact = () => {
    return (
        <section className={styles.container}>
            <div className={styles.left}>
                <span className={styles.tag}>Why CHOOSE US</span>
                <h2>We Are Committed to Your Legal Success</h2>
                <p>
                    Our team of experienced attorneys ensures that every client receives dedicated attention, expert guidance, adn the best legal solution.
                </p>

                <div className={styles.points}>
                    {points.map((item, index) => (
                        <div key={index} className={styles.point}>
                            <FaCheckCircle />
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className={styles.right}>
                <img
                src="https://gratisography.com/wp-content/uploads/2024/11/gratisography-augmented-reality-1170x780.jpg"
                alt="Law team"
                />
            </div>
        </section>
    );
};

export default WhyContact;