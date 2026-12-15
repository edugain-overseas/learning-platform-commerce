import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllCourses } from "../../../redux/course/selectors";
import { trackViewItem } from "../../../utils/analytics";
import IntroContent from "./IntroContent";
import styles from "./CourseIntroPage.module.scss";

const CourseIntroPage = () => {
  const { courseId } = useParams();
  const courses = useSelector(getAllCourses);
  const course = courses?.find(({ id }) => id === +courseId);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [courseId, containerRef]);

  //send event "view_item" to GA4
  useEffect(() => {
    if (course) trackViewItem(course);
    // eslint-disable-next-line
  }, [course?.id]);

  return (
    <div className={styles.introContainer} ref={containerRef}>
      {course ? (
        <IntroContent course={course} courses={courses} />
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default CourseIntroPage;
