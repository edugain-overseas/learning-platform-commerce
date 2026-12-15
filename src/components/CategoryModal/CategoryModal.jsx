import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { getIsLoading } from "../../redux/category/selectors";
import {
  createCategoryThunk,
  updateCategoryThunk,
} from "../../redux/category/operations";
import { useNotificationMessage } from "../../hooks/useNotificationMessage";
import Modal from "../shared/Modal/Modal";
import RichInput from "../shared/RichInput";
import Textarea from "../shared/Textarea/Textarea";
import Spinner from "../Spinner/Spinner";
import CategoryIconPicker from "./CategoryIconPicker";
import styles from "./CategoryModal.module.scss";
import CategoryColorPicker from "./CategoryColorPicker";
import CategoryIcon from "../CategoriesList/CategoriesItem/CategoryIcon";

const CategoryModal = ({
  isOpenModal,
  setIsOpenModal,
  categoryDefaultData,
}) => {
  const [messageApi, contextHolder] = useNotificationMessage();
  const [selectedBrandIcon, setSelectedBrandIcon] = useState(
    () => categoryDefaultData?.brand_icon,
  );
  const [selectedBrandColor, setSelectedBrandColor] = useState(
    () => categoryDefaultData?.brand_color,
  );
  const isLoading = useSelector(getIsLoading);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: categoryDefaultData ? categoryDefaultData.title : "",
      certificate_info: categoryDefaultData
        ? categoryDefaultData.certificate_info
        : "",
      description: categoryDefaultData ? categoryDefaultData.description : "",
    },
  });

  const onSubmit = async (data) => {
    const handleSuccessRequest = () => {
      messageApi.success({
        content: `Category ${data.title} was successfully ${
          categoryDefaultData ? "updated" : "created"
        }`,
      });
      setIsOpenModal(false);
    };
    console.log(data);

    if (!selectedBrandIcon) {
      messageApi.error({
        content: `Please choose category brand icon`,
      });
      return;
    }

    if (!selectedBrandColor) {
      messageApi.error({
        content: `Please choose category brand color`,
      });
      return;
    }

    dispatch(
      categoryDefaultData
        ? updateCategoryThunk({
            categoryId: categoryDefaultData.id,
            updatedCategoryData: {
              ...data,
              brand_icon: selectedBrandIcon,
              brand_color: selectedBrandColor,
            },
          })
        : createCategoryThunk({
            ...data,
            brand_icon: selectedBrandIcon,
            brand_color: selectedBrandColor,
          }),
    )
      .unwrap()
      .then(handleSuccessRequest);
  };

  const handleFormSubmit = (e) => {
    e.stopPropagation();
    handleSubmit(onSubmit)(e);
  };

  return (
    <>
      {contextHolder}
      <Modal
        isOpen={isOpenModal}
        closeModal={() => setIsOpenModal(false)}
        height="70%"
        width="600rem"
      >
        <div className={styles.modalHeader}>
          <span>New category</span>
        </div>
        <div className={styles.modalBody}>
          <form onSubmit={handleFormSubmit}>
            <Textarea
              maxRows={1}
              placeholder="Category title"
              {...register("title", { required: true })}
              fontSize={20}
            />
            {errors.title && (
              <span className={styles.error}>This field is required</span>
            )}
            <div className={styles.richInputWrapper}>
              <Controller
                name="certificate_info"
                control={control}
                render={() => (
                  <RichInput
                    control={control}
                    name="certificate_info"
                    placeholder="Certificate info"
                    toolbarType="normal"
                    className={styles.richInput}
                  />
                )}
              ></Controller>
              {errors.certificate_info && (
                <span className={styles.error}>This field is required</span>
              )}
            </div>
            <Textarea
              minRows={5}
              maxRows={10}
              placeholder="Category description"
              {...register("description", { required: true })}
              fontSize={16}
            />
            {errors.description && (
              <span className={styles.error}>This field is required</span>
            )}

            {selectedBrandIcon && selectedBrandColor && (
              <div className={styles.categoryBrandIcon}>
                <h5>Brand icon</h5>
                <CategoryIcon
                  icon={selectedBrandIcon}
                  color={selectedBrandColor}
                  size="60rem"
                />
              </div>
            )}
            <CategoryIconPicker
              selectedIcon={selectedBrandIcon}
              setSelectedIcon={setSelectedBrandIcon}
            />
            <CategoryColorPicker
              selectedColor={selectedBrandColor}
              setSelectedColor={setSelectedBrandColor}
            />
            <button type="submit" className={styles.submitBtn}>
              <span>{categoryDefaultData ? "Update" : "Create"}</span>
              {isLoading && <Spinner />}
            </button>
          </form>
        </div>
      </Modal>
    </>
  );
};

export default CategoryModal;
