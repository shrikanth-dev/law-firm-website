import ContactHero from "../../components/Contact/ContactHero/ContactHero";
import ContactInfo from "../../components/Contact/ContactInfo/ContactInfo";
import ContactFormSection from "../../components/Contact/ContactFormSection/ContactFormSection";
import WhyContact from "../../components/Contact/WhyContact/WhyContact";
import CTA from "../../components/About/CTA";
import FAQ from "../../components/Contact/FAQ/FAQ";

const Contact = () => {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactFormSection />
      <WhyContact />
      <CTA />
      <FAQ />
    </>
  );
};

export default Contact;