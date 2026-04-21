import styles from "./Hero.module.css";

interface Stat {
    label: string;
    value: string;
}

const stats: Stat[] = [
    {label: "Cases Won", value: "500+"},
    {label: "Happy Clients", value: "1200+"},
    {label: "Years Experience", value: "15+"},
];

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}> </div>
                <div className={styles.container}>
                    <div className={styles.content}>
                        <p className={styles.tagline}>Trusted Legal Experts</p>
                        <h1>Expert Legal Solutions You can <span>Trust</span></h1>

                        <p>Our experienced attorneys provide reliable and strategic legal representation tailored to your needs</p>

                        <div className={styles.buttons}>
                            <button className={styles.primary}>
                                Schedule Consultation
                            </button>
                            <button className={styles.secondary}>
                                Explore Services
                            </button>
                        </div>

                        {/* Stats */}
                        <div className={styles.stats}>
                            {stats.map((stat, index) => (
                                <div key={index} className={styles.statItem}>
                                    <h3>{stat.value}</h3>
                                    <p>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side (optional image later) */ }
                    {/* <div className={styles.imagePlaceholder}>
                        <div className={styles.glassCard}>
                            <img 
                                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070" 
                                alt="Lawyer" 
                            />

                            <div className={styles.floatingBadge}>
                                ⭐ Best In Service
                                {/* ⭐ 4.9 Client Rating *}
                            </div>
                        </div>
                    </div> */}
                </div>

            
            <div className={styles.trustBar}>
  <div className={styles.trustInner}>
    <div>✔ Free Consultation</div>
    <div>✔ Confidential & Secure</div>
    <div>✔ Available 24/7</div>
  </div>
</div>

        </section>
    );
};

export default Hero;