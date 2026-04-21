import styles from "./ProcessSection.module.css";

interface Step {
    number: string;
    title: string;
    description: string;
    icon: string;
}

const steps: Step[] = [
    {
        number: "1",
        title: "Consultation",
        description: "we listen to your concerns and understand your goals.",
        icon: "💬",
    },
    {
        number: "2",
        title: "Case Evaluation",
        description: "Weanalyze details and assess your legal options.",
        icon: "📄",
    },
    {
        number: "3",
        title: "Strategy",
        description: "We develop a tailored legal strategy for your case.",
        icon: "📊",
    },
    {
        number: "4",
        title: "Repesentation",
        description: "We advocate for you and work tirelessly on your behalf.",
        icon: "🏛️",
    },
];

const ProcessSection = () => {
    return (
        <section className={styles.process}>
            <p className={styles.tag}>OUR PROCESS</p>
            <h2>How We Work</h2>
            <p className={styles.subtite}>
                Aproven process designed to deliver results with clarity and confidence.
            </p>

            <div className={styles.steps}>
                {steps.map((step, index) => (
                    <div key={index} className={styles.step}>
                        <div className={styles.circle}>
                            <span>{step.icon}</span>
                            <div className={styles.number}>{step.number}</div>
                        </div>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>

                        {index !== steps.length - 1 && (
                            <div className={styles.line}></div>
                        )}

                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProcessSection;