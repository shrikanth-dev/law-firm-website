// import { div } from "framer-motion/client";
import styles  from "./PracticeGrid.module.css";

interface Practice {
    title: string;
    description: string;
    icon: string;
}

const practices: Practice[] = [
    {
        title: "Criminal Law",
        description: "Aggressive defense for individuals facing criminal charges.",
        icon: "⚖️",
    },
        {
        title: "Corporate Law",
        description: "Strategic legal counsel for businesses and organizations.",
        icon: "🏢",
    },
        {
        title: "Family Law",
        description: "Compassionate representation in family matters.",
        icon: "👨‍👩‍👧"
    },
        {
        title: "Real Estate Law",
        description: "Guidance in property transactions and disputes.",
        icon: "🏠",
    },
        {
        title: "Cyber Law",
        description: "Protecting your rigts in the digital world.",
        icon: "💻",
    },
        {
        title: "Immegration Law",
        description: "Helping clients navigate complex immigration processes.",
        icon: "🌍",
    },
];

const PracticeGrid = () => {
    return (
        <section className={styles.gridSection}>
            <p className={styles.tag}>What we DO</p>
            <h2>Our Practice Areas</h2>
            <p className={styles.subtitle}>we offer comprehensive legal services tailored to your needs.</p>

            <div className={styles.grid}>
                {practices.map((item, index) => (
                    <div key={index} className={styles.card}>

                        <div className={styles.icon}>{item.icon}</div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>

                        <button className={styles.link}>learn More →</button>


                    </div>
                ))}
            </div>
        </section>
    );
};

export default PracticeGrid;