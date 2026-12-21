import React from "react";
import { useCategoryModal } from "../../../context/CategoryModalContext";
import { ReactComponent as EditIcon } from "../../../images/icons/edit.svg";
import InsetBtn from "../../shared/InsetBtn/InsetBtn";

const EditCategoryButton = ({category}) => {
  const { openEdit } = useCategoryModal();
  return <InsetBtn icon={<EditIcon />} onClick={() => openEdit(category)} />;
};

export default EditCategoryButton;
