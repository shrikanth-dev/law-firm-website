import styles from "./ContactHero.module.css";
import { motion } from "framer-motion";

const ContactHero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>

            <div className={styles.content}>
                <motion.span
                className={styles.tag}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                >
                    CONTACT US
                </motion.span>

                <motion.h1
                initial= {{ opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{ duration: 0.6}}
                >
                    Get Legal Help <br /> When You Need It Most 
                </motion.h1>

                <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                >
                    Schedule a consultation with our experienced legal team and take the first step toward resolving your case.
                </motion.p>

                <motion.button
                className={styles.cta}
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                >
                    Book Consultation
                </motion.button>
            </div>
        </section>
    );
};

export default ContactHero;