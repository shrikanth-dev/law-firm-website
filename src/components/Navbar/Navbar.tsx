import { useState, useEffect } from "react";
import styles from "./navbar.module.css";
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const getNavClass = ({ isActive }: {isActive: boolean}) => isActive ? `${styles.navLink} ${styles.activeLink}`: styles.navLink;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={styles.logo}> LawFirm </div>

            {/* Nav Links */}
            <nav className={`${styles.navLinks} ${menuOpen ? styles.active : ""}`}>
                <NavLink to="/" end className={getNavClass}>Home</NavLink>
                <NavLink to="/about" className={getNavClass}>About Us</NavLink>
                <NavLink to="/practice-area" className={getNavClass}>Practice Areas</NavLink>
                <NavLink to="/attorneys" className={getNavClass}>Our Attorneys</NavLink>
                <NavLink to="/contact" className={({isActive}) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}>Contact</NavLink>
            </nav>

            <button className={styles.cta}>Book Consultation</button>

            {/* Hamburger menu */}
            <div className={styles.menuIcon} onClick={() => setMenuOpen(!menuOpen)}>
                ☰
            </div>

        </header>
    );
};

export default Navbar;