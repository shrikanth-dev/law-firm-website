import Hero from "../../components/Hero/Hero";
import Services from "../../components/Services/Services";
import TrustSection from "../../components/TrustSection/TrustSection";
import styles from "./Home.module.css";

const Home = () => {
    return (
        <>
            <Hero />
            {/* <Services />
            <TrustSection /> */}
            <section className={styles.sectionLight}>
            <Services />
            <TrustSection />
            </section>
        </>
    );
};

export default Home;