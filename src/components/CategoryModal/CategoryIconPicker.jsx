import { useCategoryIcons } from "../../context/CategoryIconsContext";
import { serverName } from "../../http/server";
import Accordion from "../shared/Accordion/Accordion";
import styles from "./CategoryModal.module.scss";

const CategoryIconPicker = ({ selectedIcon, setSelectedIcon }) => {
  const { icons } = useCategoryIcons();

  if (icons.length === 0) {
    return null;
  }

  return (
    <div className={styles.categoryIconPickerContainer}>
      <Accordion
        header={<h4>Choose brand icon</h4>}
        headerClassName={styles.pickerHeader}
        contentClassName={styles.pickerContent}
        content={
          <ul>
            {icons.map((icon) => (
              <li key={icon}>
                <div
                  className={`${styles.iconContainer} ${
                    selectedIcon === icon ? styles.selected : ""
                  }`}
                  onClick={() => setSelectedIcon(icon)}
                >
                  <div
                    className={styles.icon}
                    style={{
                      backgroundImage: `url(${serverName}${icon})`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        }
      />
    </div>
  );
};

export default CategoryIconPicker;
