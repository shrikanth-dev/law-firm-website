import { useState } from "react";
import styles from "./FAQ.module.css";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData = [
    {
        question: "How quickly will I receive a response?",
        answer: "We usually respond within 4 hours on business days.",
    },
    {
        question: "Is the consultation free?",
        answer: "Yes, we offer an initial free consultation for all clients.",
    },
    {
        question: "What documents should I bring",
        answer: "Bring any relevant legal documents, contracts, or records related related to your case.",
    },
    {
        question: "Do you handle confidential cases?",
        answer: "Absolutely. All client information is kept strictly confidential."
    },
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <section className={styles.container}>
            <div className={styles.header}>
                <span className={styles.tag}>FAQ</span>
                <h2>Frequently Asked Questions</h2>
            </div>

            <div className={styles.faqList}>
                {faqData.map((item, index) => (
                    <div key={index} className={styles.item}>
                        <div className={styles.question} onClick={() => toggleFAQ(index)}>
                            <h3>{item.question}</h3>
                            <span>{activeIndex === index ? <FaMinus /> : <FaPlus />}
                            </span>
                        </div>

                        <div
                        className={`${styles.answer} ${activeIndex === index ? styles.show : ""}`}
                        >
                            <p>{item.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQ;