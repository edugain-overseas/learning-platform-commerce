import { useCategoryIcons } from "../../context/CategoryIconsContext";
import Accordion from "../shared/Accordion/Accordion";
import styles from "./CategoryModal.module.scss";

const CategoryColorPicker = ({ selectedColor, setSelectedColor }) => {
  const { colors } = useCategoryIcons();

  if (!colors || colors?.length === 0) {
    return null;
  }

  return (
    <div className={styles.categoryIconPickerContainer}>
      <Accordion
        header={<h4>Choose brand color</h4>}
        headerClassName={styles.pickerHeader}
        contentClassName={styles.pickerContent}
        content={
          <ul>
            {colors.map((color) => (
              <li key={color}>
                <div
                  className={`${styles.iconContainer} ${styles.colorContainer} ${
                    selectedColor === color ? styles.selected : ""
                  }`}
                  onClick={() => setSelectedColor(color)}
                >
                  <div
                    className={styles.icon}
                    style={{
                      backgroundColor: color,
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

export default CategoryColorPicker;
