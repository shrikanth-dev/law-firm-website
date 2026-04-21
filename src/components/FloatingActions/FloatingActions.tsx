import styles from "./FloatingActions.module.css";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const FloatingActions = () => {
  return (
    <div className={styles.container}>
      <a href="tel: +91 98765 43210" className={styles.call}>
        <FaPhoneAlt />
      </a>

      <a
        href="https://wa.me/919876543210?text=Hello%20I%20need%20legal%20consultation"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsapp}
      >
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default FloatingActions;
