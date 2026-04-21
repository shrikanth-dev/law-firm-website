import styles from "./trustSection.module.css";

interface Stat {
    value: string;
    label: string
}

const stats: Stat[] = [
    {value: "100+", label: "Crore Won"},
    {value: "750+", label: "Clients Served"},
    {value: "98%", label: "Success Rate"},
    {value: "30+", label: "Year Experience"},
]


const TrustSection = () => {
    return (
    <>   
        <section className={styles.trust}>
            <div className={styles.container}>
                <div className={styles.left}>
                    <h2>Building Trust & delivering Results</h2>

                    <p>Comprehensive legal services tailored to your needs with a proven track record of success.</p>
                    <div className={styles.stats}>
                        {stats.map((stat, index) => (
                            <div key={index} className={styles.statItem}>
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    <div className={styles.badges}>
                        <span>⭐ Top rated Attorneys</span>
                        <span>👥 750+ Clients</span>
                        <span>💳 secure payments</span>
                    </div>
                </div>

                <div className={styles.right}>
                    <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070" alt="Consultation" />
                    {/* <div className={styles.card}>
                        <p>
                            "Exceptional legal support! the team handled my case with professionalism and care."
                        </p>
                        <span>- Client Review</span>
                    </div> */}
                </div>
            </div>
        </section>


    <section className={styles.section}>
      <div className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.left}>
          <h2>Ready To Discuss Your Case?</h2>
          <p>Book a free consultation with our legal experts.</p>

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <div className={styles.icon}>🏛 </div>
              <h4>Courtroom Success</h4>
              <p>Proven legal victories</p>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.icon}>📚</div>
              <h4>Experience</h4>
              <p>Decades of expertise</p>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.icon}>🤝</div>
              <h4>Client Focus</h4>
              <p>Your success matters</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (TESTIMONIAL CARD) */}
        <div className={styles.right}>
          <div className={styles.testimonialCard}>
            <div className={styles.header}>
              <span className={styles.google}>Google</span>
              <span className={styles.stars}>⭐⭐⭐⭐⭐</span>
            </div>
            {/* <div className={styles.stars}>⭐⭐⭐⭐⭐</div> */}

            <p>
              "Exceptional legal support! The team handled my case with
              professionalism and care."
            </p>
            <span>- Michael S.</span>

            <hr />

            <p>
              "Highly recommend their services. Very responsive and
              knowledgeable."
            </p>
            <span>- Emily R.</span>

          </div>
        </div>

      </div>
    </section>

    </>
    );
};

export default TrustSection;