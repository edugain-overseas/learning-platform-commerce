import { useNotificationMessage } from "../../hooks/useNotificationMessage";
import Modal from "../shared/Modal/Modal";
import CategoryForm from "./CategoryForm";

const CategoryModal = ({ isOpen, closeModal, categoryDefaultData }) => {
  const [messageApi, contextHolder] = useNotificationMessage();

  return (
    <>
      {contextHolder}
      <Modal
        isOpen={isOpen}
        closeModal={closeModal}
        height="90%"
        width="700rem"
        overlayStyles={{ backdropFilter: "none" }}
      >
        {isOpen && (
          <CategoryForm
            key={categoryDefaultData?.id ?? "new"}
            categoryDefaultData={categoryDefaultData}
            closeModal={closeModal}
            messageApi={messageApi}
          />
        )}
      </Modal>
    </>
  );
};

export default CategoryModal;
