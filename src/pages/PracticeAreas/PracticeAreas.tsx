import styles from "./PracticeAreas.module.css";


import PracticeHero from "../../components/PracticeHero/PracticeHero";
import PracticeGrid from "../../components/PracticeGrid/PracticeGrid";
import FeaturedPractice from "../../components/FeaturedPractice/FeaturedPractice";
import ProcessSection from "../../components/ProcessSection/ProcessSection";
// import EngagementSection from "../../components/EngagementSection/EngagementSection";
import CTA from "../../components/About/CTA/index"


const PracticeAreas = () => {

    return (
        <div className={styles.page}>
            <PracticeHero />
            <PracticeGrid />
            <FeaturedPractice />
            <ProcessSection />
            <CTA />
            {/* <EngagementSection /> */}
        </div>
    );
};

export default PracticeAreas;