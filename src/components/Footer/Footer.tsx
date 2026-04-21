import styles from "./Footer.module.css";
import { Link } from "react-router-dom";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaStar } from "react-icons/fa";

const Footer = () => {
  const handleSubscribe = () => {
    alert("Subscribed successfully!");
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.cta}>
        <div className={styles.ctaContent}>
          <div>
            <h2>Need Legal Help? Let's Talk.</h2>
            <p>Get in touch for a confidential consultation today.</p>
          </div>
          <Link to="/consultation" className={styles.ctaBtn}>
            Book Consultation
          </Link>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.col}>
          <h3>Justice & Co.</h3>
          <p>Trusted legal advisors with over 15 years of experience.</p>

          <div className={styles.contact}>
            <a
              href="https://maps.google.com/?q=Hyderabad"
              target="_blank"
              rel="noreferrer"
            >
              <FaMapMarkerAlt />
              Hyderbad, India
            </a>
            <a href="tel: +919876543210">
              <FaPhone />
              +91 9876543210
            </a>
            <a href="mailto:info@lawfirm.com">
              <FaEnvelope /> info@lawfirm.com
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4>Practice Areas</h4>
          <ul>
            <li>Criminal Law</li>
            <li>Family Law</li>
            <li>Corporate Law</li>
            <li>Property Law</li>
            <li>Immigration</li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/practice-area">Practice Areas</Link>
            </li>
            <li>
              <Link to="/attorneys">Attorneys</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <div className={styles.hours}>
            <h4>Working Hours</h4>
            <ul>
              <li>
                <span>Sunday: </span> Closed
              </li>
              <li>
                <span>Mon - Fri:</span>  10:00 AM – 6:00 PM
              </li>
              <li>
                <span>Saturday: </span> 10:00 AM – 6:00 PM
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.col}>
          <h4>NewsLetter</h4>
          <p>Stay updated with legal insights</p>

          <div className={styles.newsletter}>
            <input type="email" placeholder="Enter your Name" />
            <button onClick={handleSubscribe}>Subscribe</button>
          </div>
        </div>
      </div>

      <div className={styles.trust}>
        <span>
          <FaStar /> Rated 4.9/5
        </span>
        <span>⚖️ Bar Council Certified</span>
        <span>🔒 Privacy Protected</span>
        <span>🏆 Award Winning Firm</span>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 Justice & Co. All Rights Reserved</p>
        <div className={styles.bottomLinks}>
          <span>Privacy Policy</span>
          <span>Terms of Seervice</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
