import { ReactComponent as PlusIcon } from "../../images/icons/plus.svg";
import { useCategoryModal } from "../../context/CategoryModalContext";
import styles from "./CreateCategoryBtn.module.scss";

const CreateCategoryBtn = () => {
  const { openCreate } = useCategoryModal();
  return (
    <>
      <button className={styles.createCategoryBtn} onClick={openCreate}>
        <PlusIcon />
        <span>Create new category</span>
      </button>
    </>
  );
};

export default CreateCategoryBtn;
