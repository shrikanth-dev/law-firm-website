import { motion } from "framer-motion";
import styles from "./Team.module.css";

const team = [
  {
    name: "John Anderson",
    role: "Senior Lawyer",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sarah Williams",
    role: "Corporate Lawyer",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "David Miller",
    role: "Criminal Lawyer",
    img: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Emily Clark",
    role: "Family Lawyer",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Team = () => {
  return (
    <section className={styles.team}>
      <div className={styles.container}>

        {/* HEADER */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className={styles.tag}>OUR TEAM</p>
          <h2>
            Meet Our <span>Experts</span>
          </h2>
        </motion.div>

        {/* GRID */}
        <div className={styles.grid}>
          {team.map((member, index) => (
            <motion.div
              key={index}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className={styles.imageWrapper}>
                <img src={member.img} alt={member.name} />

                {/* HOVER OVERLAY */}
                <div className={styles.overlay}>
                  <button>View Profile</button>
                </div>
              </div>

              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;