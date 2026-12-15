import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllCategories } from "../../redux/category/selectors";
import { getAllCourses } from "../../redux/course/selectors";
import { serverName } from "../../http/server";
import HomeSlider from "./shared/HomeSlider";
import SliderSectionHeader from "./shared/SliderSectionHeader";
import styles from "./HomePage.module.scss";
import CategoryIcon from "../../components/CategoriesList/CategoriesItem/CategoryIcon";

export const renderCategoryItem = (category) => {
  const categoryMainIconPath = category.icons.find(
    (icon) => icon.is_main,
  )?.path;

  const iconURL = `${serverName}/${categoryMainIconPath}`;

  return (
    <Link to={`/courses/all`} state={{ categoryId: category.id }}>
      <div className={styles.categoryCardContainer}>
        <div
          className={styles.categoryCard}
          style={{ "--bg": categoryMainIconPath && `url(${iconURL})` }}
        >
          <div className={styles.categoryIcon}>
            <CategoryIcon color="#29ca6a"/>
          </div>

          <div className={styles.categoryInfo}>
            <h4 className={styles.categoryTitle}>
              <span>{category.title}</span>
            </h4>
            <p className={styles.certificateInfo}>
              {category.coursesCount}{" "}
              {category.coursesCount > 1 ? "Courses" : "Course"}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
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
