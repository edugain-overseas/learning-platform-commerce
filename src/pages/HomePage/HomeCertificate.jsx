import styles from "./HomePage.module.scss";

const HomeCertificate = () => {
  return (
    <section className={styles.certificates}>
      <div className={styles.sectionContainer}>
        <h3>What do you get?</h3>
        <p>
          Your achievements are{" "}
          <b>recognized with a certificate of completion</b>, confirming the
          knowledge and skills gained during your course.
        </p>
        <div className={styles.images}>
          <div>
            <img
              src="/images/course_certificate_sample.webp"
              alt="course certificate"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <div>
            <img
              src="/images/program_certificate_sample.webp"
              alt="program certificate"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCertificate;
