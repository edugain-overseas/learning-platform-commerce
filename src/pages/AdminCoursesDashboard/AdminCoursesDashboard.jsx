import { useMemo } from "react";
import { useSelector } from "react-redux";
import { getAllCategories } from "../../redux/category/selectors";
import { CategoryIconsProvider } from "../../context/CategoryIconsContext";
import { CategoryModalProvider } from "../../context/CategoryModalContext";
import CategoriesItem from "../../components/CategoriesList/CategoriesItem/CategoriesItem";
import CreateCategoryBtn from "../../components/CreateCategoryBtn/CreateCategoryBtn";
import useLocalStorage from "../../hooks/useLocalStorage";
import styles from "./AdminCoursesDashboard.module.scss";
import { useScrollIntoViewTargetCategory } from "../../hooks/useScrollIntoViewTargetCategory";

const AdminCoursesDashboard = () => {
  const categories = useSelector(getAllCategories);
  const [lastOpenCategoryId, setLastOpenCategoryId] = useLocalStorage(
    "admin-preference__category-last-open",
    null,
  );

  useScrollIntoViewTargetCategory(lastOpenCategoryId, categories.length > 0);

  const sortedCategories = useMemo(() => {
    return [...categories].sort((a, b) => a.title.localeCompare(b.title));
  }, [categories]);

  return (
    <CategoryIconsProvider>
      <CategoryModalProvider>
        <div className={styles.wrapper}>
          <ul className={styles.categoryList}>
            {sortedCategories.map((category, index) => (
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
            <li>
              <CreateCategoryBtn />
            </li>
          </ul>
        </div>
      </CategoryModalProvider>
    </CategoryIconsProvider>
  );
};

export default AdminCoursesDashboard;
