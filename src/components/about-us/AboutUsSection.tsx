import styles from "./AboutUsSection.module.scss";

const AboutUsSection = () => {
  return (
    <section className={styles.aboutUs}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>About Us</span>

          <h2>
            Built By Students,
            <br />
            <span>Powered By Community</span>
          </h2>

          <p>
            Built within the MSC student activity community to transform
            learning into an active, collaborative, and competitive experience.
          </p>
        </div>

        <div className={styles.features}>
          <div className={`${styles.feature} ${styles.first}`}>
            <h3>Challenge-Based Learning</h3>
            <p>Empower students through real challenges</p>
          </div>

          <div className={`${styles.feature} ${styles.middle}`}>
            <h3>Real Performance Evaluation</h3>
            <p>Connect education with measurable skill assessment</p>
          </div>

          <div className={`${styles.feature} ${styles.third}`}>
            <h3>Student-driven Community</h3>
            <p>Create a sustainable tech community led by students</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
