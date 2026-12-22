import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useFilteredCoursesData } from "../../hooks/useFiltredCoursesData";
import useLocalStorage from "../../hooks/useLocalStorage";
import CategoriesItem from "./CategoriesItem/CategoriesItem";
import styles from "./CategoriesList.module.scss";
import { useScrollIntoViewTargetCategory } from "../../hooks/useScrollIntoViewTargetCategory";

const CategoriesList = () => {
  const { state } = useLocation();
  const [lastOpenCategoryId, setLastOpenCategoryId] = useLocalStorage(
    "user-preference__category-last-open",
    null,
  );

  const targetCategoryId = state?.categoryId || lastOpenCategoryId;

  useEffect(() => {
    if (state?.categoryId) {
      setLastOpenCategoryId(state.categoryId);
    }
    // eslint-disable-next-line
  }, [state?.categoryId]);

  const { categories } = useFilteredCoursesData();
  useScrollIntoViewTargetCategory(targetCategoryId, categories.length > 0);

  return (
    <ul className={styles.categoryList}>
      {categories.map((category, index) => (
        <CategoriesItem
          key={category.id}
          category={category}
          defaultDropdownOpen={
            lastOpenCategoryId
              ? lastOpenCategoryId === category.id
              : index === 0
          }
          isLastOpen={lastOpenCategoryId === category.id}
          setLastOpenCategoryId={setLastOpenCategoryId}
        />
      ))}
    </ul>
  );
};

export default CategoriesList;
