import styles from "./ContactFormSection.module.css";
import { useState } from "react";

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practice: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
    alert("Message sent successfullly!");
  };

  return (
    <section className={styles.container}>
      <div className={styles.formBox}>
        <h2>Send Us a Message</h2>
        <p>Fill out the form and we'll get back to you shortly.</p>

        <form onSubmit={handleSubmit}>
          <div className={styles.row}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
            <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            />
          </div>

          <div className={styles.row}>
            <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            />
            <select name="practice" onChange={handleChange}>
                <option value="">Practice Area</option>
                <option>Corporate Law</option>
                <option>Criminal Defense</option>
                <option>Family Law</option>
                <option>Real Estate</option>
            </select>  
          </div>

          <textarea 
          name="message"
          placeholder="How can we help you?"
          rows={5}
          onChange={handleChange}
          required
          />

          <button type="submit" className={styles.submitBtn}>Send Message</button>
        </form>
      </div>

      <div className={styles.mapBox}>
        <iframe 
        src="https://www.google.com/maps?q=Hyderabad&output=embed" loading="lazy"></iframe>
      </div>
    </section>
  );
};

export default ContactFormSection;
