import styles from "./ContactInfo.module.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

const contactData = [
    {
        icon: < FaMapMarkerAlt />,
        title: "Our Office",
        details: ["Road No.36","Jublilee Hills, Hyderabad", "Telangana 500033"],
    },
    {
        icon: < FaPhoneAlt />,
        title: "Phone",
        details: ["+91 98765 43210", "+91 90123 45678"],
    },
    {
        icon: < FaEnvelope />,
        title: "Email",
        details: ["contact@lawfirm.com", "info@lawfirm.com"],
    },
    {
        icon: < FaClock/>,
        title: "Working Hours",
        details: ["Mon - Sat: 10:00 AM - 6:00 PM", "sunday: closed"],
    },
];

const ContactInfo = () => {
    return (
        <section className={styles.container}>
            {contactData.map((item, index) => (
                <div key={index} className={styles.card}>
                    <div className={styles.icon}>{item.icon}</div>
                    <h3>{item.title}</h3>
                    {item.details.map((line, i) => (
                        <p key={i}>{line}</p>
                    ))}
                </div>
            ))}
        </section>
    );
};

export default ContactInfo;