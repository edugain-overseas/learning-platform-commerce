import { useMemo } from "react";
import { useSelector } from "react-redux";
import { getAllCategories } from "../../redux/category/selectors";
import { getAllCourses } from "../../redux/course/selectors";
import HomeSlider from "./shared/HomeSlider";
import SliderSectionHeader from "./shared/SliderSectionHeader";
import CategoryCardItem from "../../components/CategoryCardItem/CategoryCardItem";
import styles from "./HomePage.module.scss";

export const renderCategoryItem = (category) => {
  return <CategoryCardItem category={category} />;
};

const HomeCategories = () => {
  const categories = useSelector(getAllCategories);
  const courses = useSelector(getAllCourses);

  const categoriesData = useMemo(() => {
    const courseCountByCategoryIdMap = new Map();
    courses.forEach(({ category_id }) =>
      courseCountByCategoryIdMap.set(
        category_id,
        (courseCountByCategoryIdMap.get(category_id) ?? 0) + 1,
      ),
    );
    return categories.map((cat) => ({
      ...cat,
      coursesCount: courseCountByCategoryIdMap.get(cat.id),
    }));
  }, [courses, categories]);

  return (
    <section className={styles.categories}>
      <div className={styles.sectionContainer}>
        <HomeSlider renderItem={renderCategoryItem} items={categoriesData}>
          <SliderSectionHeader
            title="Categories of Courses"
            link="courses/all"
          />
        </HomeSlider>
      </div>
    </section>
  );
};

export default HomeCategories;
