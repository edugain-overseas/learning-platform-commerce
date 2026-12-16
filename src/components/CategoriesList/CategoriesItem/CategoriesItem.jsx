import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllCourses } from "../../../redux/course/selectors";
import { getUserCourses, getUserType } from "../../../redux/user/selectors";
import { useListMode } from "../../../context/ListModeContext";
import { useFilteredCoursesData } from "../../../hooks/useFiltredCoursesData";
import { ReactComponent as EditIcon } from "../../../images/icons/edit.svg";
import useLocalStorage from "../../../hooks/useLocalStorage";
import CoursesList from "../../CoursesList/CoursesList";
import ProgressBar from "../../shared/ProgressBar/ProgressBar";
import InfoBtn from "../../shared/InfoBtn/InfoBtn";
import CategoryModal from "../../CategoryModal/CategoryModal";
import InsetBtn from "../../shared/InsetBtn/InsetBtn";
import CategoryBuyAllBtn from "./CategoryBuyAllBtn";
import CategoryCertificateBtn from "./CategoryCertificateBtn";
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
  lastOpenCategoryId,
  setLastOpenCategoryId,
}) => {
  const dropdownRef = useRef();
  const [dropDownOpen, setDropDownOpen] = useState(defaultDropdownOpen);
  const [isEditCategoryModalOpen, setIsEditCatgoryModalOpen] = useState(false);
  const [coursesFilter, setCoursesFilter] = useLocalStorage(
    `admin-preference__category-courses-filter-${category.id}`,
    coursesFilterOptions[0],
  );

  const { pathname } = useLocation();

  const isProgressHidden = pathname.includes("courses");

  const openEditCategoryModal = () => setIsEditCatgoryModalOpen(true);

  const allCourses = useSelector(getAllCourses);
  const { courses } = useFilteredCoursesData();

  const userCourses = useSelector(getUserCourses);
  const isModer = useSelector(getUserType) === "moder";

  const { selectedListModeIndex } = useListMode();

  const categoryCourses = allCourses.filter(
    (course) => course.category_id === category.id,
  );

  const coursesToDisplay = courses.filter(
    (course) => course.category_id === category.id,
  );

  const filtredCoursesToDisplay = coursesToDisplay.filter((course) => {
    if (coursesFilter === coursesFilterOptions[0]) return true;
    return course.type === coursesFilter;
  });

  const userCoursesInCategory = categoryCourses.filter(({ id }) =>
    userCourses?.find(({ course_id }) => course_id === id),
  );

  const progress =
    userCoursesInCategory.reduce((sum, { progress }) => sum + progress, 0) /
    categoryCourses.length;

  const studentBuyAllCourses = categoryCourses.every((course) => course.bought);

  const studentBtn = studentBuyAllCourses ? (
    <CategoryCertificateBtn categoryId={category.id} />
  ) : (
    <CategoryBuyAllBtn categoryId={category.id} disabled={!dropDownOpen} />
  );

  const handleToggleDropDown = () => {
    const dropdown = dropdownRef.current;
    if (dropdown) {
      dropdown.style.maxHeight = dropDownOpen
        ? "0px"
        : `${dropdown.scrollHeight}px`;
    }

    if (!dropDownOpen) {
      setLastOpenCategoryId?.(category.id);
    } else if (lastOpenCategoryId === category.id) {
      setLastOpenCategoryId?.(null);
    }

    setDropDownOpen((prev) => !prev);
  };

  useEffect(() => {
    const dropdown = dropdownRef.current;

    if (dropdown) {
      dropdown.style.maxHeight = dropDownOpen
        ? dropdown.scrollHeight + "px"
        : 0 + "px";
    }
    // eslint-disable-next-line
  }, [selectedListModeIndex]);

  useEffect(() => {
    if (defaultDropdownOpen && dropdownRef?.current) {
      const dropdown = dropdownRef.current;
      if (dropdown) {
        if (defaultDropdownOpen) {
          dropdown.style.maxHeight = `${dropdown.scrollHeight}px`;
          setDropDownOpen(true);
        }
      }
    }
    // eslint-disable-next-line
  }, [defaultDropdownOpen]);

  return (
    <li className={styles.itemWrapper} id="wrapper">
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
              <p
                dangerouslySetInnerHTML={{ __html: category.certificate_info }}
              ></p>
            </div>
          </div>
        </div>
        <div className={styles.tools}>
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
              <InsetBtn icon={<EditIcon />} onClick={openEditCategoryModal} />
              <CategoryModal
                isOpenModal={isEditCategoryModalOpen}
                setIsOpenModal={setIsEditCatgoryModalOpen}
                categoryDefaultData={category}
              />
            </>
          )}
          <div className={styles.infoWrapper}>
            <span>About the Courses</span>
            <InfoBtn infoContent={category.description} orientation="left" />
          </div>
          {!isModer && studentBtn}
        </div>
      </div>
      <div
        className={`${styles.dropdown} ${dropDownOpen ? styles.open : ""}`}
        id="dropdown"
        ref={dropdownRef}
      >
        <div
          className={styles.dropDownContent}
          style={{ paddingTop: selectedListModeIndex === 0 ? "16rem" : "8rem" }}
        >
          <CoursesList
            courses={filtredCoursesToDisplay}
            categoryId={category.id}
          />
        </div>
      </div>
    </li>
  );
};

export default CategoriesItem;
