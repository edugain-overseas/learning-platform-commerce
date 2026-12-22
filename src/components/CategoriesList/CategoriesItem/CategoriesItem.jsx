import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllCourses } from "../../../redux/course/selectors";
import { getUserCourses, getUserType } from "../../../redux/user/selectors";
import { useListMode } from "../../../context/ListModeContext";
import { useFilteredCoursesData } from "../../../hooks/useFiltredCoursesData";
import useLocalStorage from "../../../hooks/useLocalStorage";
import CoursesList from "../../CoursesList/CoursesList";
import ProgressBar from "../../shared/ProgressBar/ProgressBar";
import InfoBtn from "../../shared/InfoBtn/InfoBtn";
import CategoryBuyAllBtn from "./CategoryBuyAllBtn";
import CategoryCertificateBtn from "./CategoryCertificateBtn";
import EditCategoryButton from "./EditCategoryButton";
import AntSegment from "../../AntComponents/AntSegment";
import CategoryIcon from "./CategoryIcon";
import styles from "./CategoriesItem.module.scss";

const designTokens = {
  itemActiveBg: "transparent",
  itemColor: "#5e5e5e",
  itemHoverBg: "transparent",
  itemHoverColor: "#5e5e5e",
  itemSelectedBg: "#5f1314",
  itemSelectedColor: "#fff",
};
const coursesFilterOptions = ["all", "short", "long"];

const CategoriesItem = ({
  category,
  defaultDropdownOpen = true,
  isLastOpen = false,
  setLastOpenCategoryId,
}) => {
  const [dropDownOpen, setDropDownOpen] = useState(defaultDropdownOpen);
  const [wasOpened, setWasOpened] = useState(defaultDropdownOpen);

  const [coursesFilter, setCoursesFilter] = useLocalStorage(
    `admin-preference__category-courses-filter-${category.id}`,
    coursesFilterOptions[0],
  );

  const { pathname } = useLocation();
  const isProgressHidden = pathname.includes("courses");

  const allCourses = useSelector(getAllCourses);
  const { courses } = useFilteredCoursesData();
  const userCourses = useSelector(getUserCourses);
  const isModer = useSelector(getUserType) === "moder";
  const { selectedListModeIndex } = useListMode();
  console.log(selectedListModeIndex);

  const categoryCourses = useMemo(
    () => allCourses.filter((c) => c.category_id === category.id),
    [allCourses, category.id],
  );

  const filtredCoursesToDisplay = useMemo(
    () =>
      courses.filter((course) => {
        if (course.category_id !== category.id) return false;
        if (coursesFilter === coursesFilterOptions[0]) return true;
        return course.type === coursesFilter;
      }),
    [courses, category.id, coursesFilter],
  );

  const userCoursesInCategory = useMemo(
    () =>
      categoryCourses.filter(({ id }) =>
        userCourses?.find(({ course_id }) => course_id === id),
      ),
    [categoryCourses, userCourses],
  );

  const progress =
    categoryCourses.length === 0
      ? 0
      : userCoursesInCategory.reduce((sum, { progress }) => sum + progress, 0) /
        categoryCourses.length;

  const studentBuyAllCourses = categoryCourses.every((c) => c.bought);
  const studentBtn = studentBuyAllCourses ? (
    <CategoryCertificateBtn categoryId={category.id} />
  ) : (
    <CategoryBuyAllBtn categoryId={category.id} disabled={!dropDownOpen} />
  );

  const handleToggleDropDown = useCallback(() => {
    if (!dropDownOpen) {
      setWasOpened(true);
      setLastOpenCategoryId?.(category.id);
    } else if (isLastOpen) {
      setLastOpenCategoryId?.(null);
    }
    setDropDownOpen((prev) => !prev);
  }, [dropDownOpen, isLastOpen, category.id, setLastOpenCategoryId]);

  useEffect(() => {
    if (defaultDropdownOpen) {
      setDropDownOpen(true);
      setWasOpened(true);
    }
  }, [defaultDropdownOpen]);

  return (
    <li className={styles.itemWrapper}>
      <div
        className={styles.categoryPanel}
        id={`category-panel-${category.id}`}
        onClick={(e) => {
          if (e.currentTarget !== e.target) return;
          handleToggleDropDown();
        }}
      >
        <div className={styles.panelStartWrapper}>
          <div className={styles.titleWrapper} onClick={handleToggleDropDown}>
            <CategoryIcon
              icon={category.brand_icon}
              color={category.brand_color}
              size="32rem"
              borderWidth="1.4rem"
              borderRadius="8rem"
              iconSize="20rem"
            />
            <div className={styles.nameWrapper}>
              <h3>{category.title}</h3>
            </div>
          </div>
        </div>
        <div
          className={styles.tools}
          onClick={(e) => {
            if (e.currentTarget !== e.target) return;
            handleToggleDropDown();
          }}
        >
          {!isModer ? (
            <>
              <p>
                <span>Purchase in Category: </span>
                {`${userCoursesInCategory.length} / ${categoryCourses.length}`}
              </p>
              {!isProgressHidden && (
                <div className={styles.progressWrapper}>
                  <span>Progress:</span>
                  <ProgressBar
                    value={Math.round(progress)}
                    disabled={userCoursesInCategory.length === 0}
                  />
                </div>
              )}
            </>
          ) : (
            <>
              <AntSegment
                options={coursesFilterOptions}
                value={coursesFilter}
                onChange={(value) => setCoursesFilter(value)}
                designTokens={designTokens}
                className={styles.segment}
              />
              <EditCategoryButton category={category} />
            </>
          )}
          <div className={styles.infoWrapper}>
            <span>About the Courses</span>
            <InfoBtn infoContent={category.description} orientation="left" />
          </div>
          {!isModer && studentBtn}
        </div>
      </div>

      <div className={`${styles.dropdown} ${dropDownOpen ? styles.open : ""}`}>
        <div className={styles.dropDownContent}>
          <div
            style={{
              paddingTop: selectedListModeIndex === 1 ? "8rem" : "16rem",
            }}
          >
            {wasOpened && (
              <CoursesList
                courses={filtredCoursesToDisplay}
                categoryId={category.id}
              />
            )}
          </div>
        </div>
      </div>
    </li>
  );
};

export default memo(CategoriesItem);
