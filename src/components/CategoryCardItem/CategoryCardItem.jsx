import { Link } from "react-router-dom";
import styles from "./CategoryCardItem.module.scss";
import CategoryIcon from "../CategoriesList/CategoriesItem/CategoryIcon";

const CategoryCardItem = ({ category }) => {
  return (
    <Link to={`/courses/all`} state={{ categoryId: category.id }}>
      <div className={styles.categoryCardContainer}>
        <div className={styles.categoryCard}>
          <div className={styles.categoryIcon}>
            <CategoryIcon
              icon={category.brand_icon}
              color={category.brand_color}
            />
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

export default CategoryCardItem;
