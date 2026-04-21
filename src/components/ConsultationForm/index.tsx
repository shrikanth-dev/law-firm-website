import { useForm } from "react-hook-form";
import styles from "./ConsultationForm.module.css";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  issue: string;
};

const ConsultationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
  };

  return (
    <div className={styles.formCard}>
      
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.stars}>★★★★★</span>
        <span>Trusted Law Firm</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Full Name"
          {...register("fullName", { required: "Name is required" })}
        />
        {errors.fullName && <p>{errors.fullName.message}</p>}

        <input
          placeholder="Email Address"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          placeholder="Phone Number"
          {...register("phone", { required: "Phone is required" })}
        />
        {errors.phone && <p>{errors.phone.message}</p>}

        <select {...register("issue", { required: true })}>
          <option value="">Type of Legal Issue</option>
          <option value="family">Family Law</option>
          <option value="criminal">Criminal Defense</option>
          <option value="corporate">Corporate Law</option>
        </select>

        <button type="submit">Request Consultation</button>

      </form>

      {/* Footer */}
      <p className={styles.secure}>
        🔒 100% Confidential & Secure
      </p>

      {/* <div className={styles.payments}>
        <span>VISA</span>
        <span>MasterCard</span>
        <span>PayPal</span>
      </div> */}

    </div>
  );
};

export default ConsultationForm;