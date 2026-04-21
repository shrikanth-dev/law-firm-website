import ConsultationForm from "../ConsultationForm";
import styles from "./Services.module.css";

interface Service {
    title: string;
    description: string;
    icon: string;
}

const services: Service[] = [
    {
        title: "Corporate Law",
        description: "Expert solutions for business legal needs and compliance.",
        icon: "🏢",
    },
    {
        title: "Criminal Defene",
        description: "Strong representation to protect your rights.",
        icon: "⚖️",
    },
    {
        title: "Family Law",
        description: "handling sensitive family matters with care.",
        icon: "👨‍👩‍👧"
    },
    {
        title: "Real Estate Law",
        description: "Legal assistance in property transactions and disputes.",
        icon: "🏠"
    },
        {
        title: "Intellectual Property",
        description: "Protect yourr ideas, trademarks, and copyrights.",
        icon: "💡"
    },
    {
        title: "Civil Litigation",
        description: "Professionl handling of disputes and lawsuits.",
        icon: "📜"
    }, 
];

const Services = () => {
    return (
        <section className={styles.services}>
            <div className={styles.header}>
                <h2>Our Practice Areas</h2>
                <p>Comprehensive Legal ServicesTailored to Your Needs.</p>
            </div>

            <div className={styles.grid}>
                {services.map((service, index) => (
                    <div key={index} className={styles.card}>
                        <div className={styles.icon}>{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <button className={styles.learnMoreBtn}>
                            Learn More →
                        </button>
                    </div>
                ))}
            </div>

            <div className={styles.cta}>
                <button>View All Services</button>
            </div>
            
            <ConsultationForm />


        </section>
    );
};

export default Services;