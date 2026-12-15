import { useState } from "react";
import HomeHero from "./HomeHero/HomeHero";
import HomeCategories from "./HomeCategories";
import HomeCourses from "./HomeCourses";
import HomeStats from "./HomeStats";
import HomeOfferInfo from "./HomeOfferInfo";
import HomeFooter from "./HomeFooter";
import styles from "./HomePage.module.scss";
import HomeCertificate from "./HomeCertificate";

const HomePage = () => {
  const [showArrowOnHero, setShowScrollOnHero] = useState(true);
  return (
    <div
      className={styles.container}
      onScroll={() => {
        if (showArrowOnHero) {
          setShowScrollOnHero(false);
        }
      }}
    >
      <HomeHero showArrow={showArrowOnHero} />
      <HomeCategories />
      <HomeCourses />
      <HomeCertificate />
      <HomeStats />
      <HomeOfferInfo />
      <HomeFooter />
    </div>
  );
};

export default HomePage;
