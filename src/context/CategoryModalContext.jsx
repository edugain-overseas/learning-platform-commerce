import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import CategoryModal from "../components/CategoryModal/CategoryModal";

const CategoryModalContext = createContext(null);

export const useCategoryModal = () => {
  const ctx = useContext(CategoryModalContext);
  if (!ctx) {
    throw new Error(
      "useCategoryModal must be used within CategoryModalProvider",
    );
  }
  return ctx;
};

export const CategoryModalProvider = ({ children }) => {
  const [state, setState] = useState({ isOpen: false, category: null });

  const openCreate = useCallback(
    () => setState({ isOpen: true, category: null }),
    [],
  );
  const openEdit = useCallback(
    (category) => setState({ isOpen: true, category }),
    [],
  );
  const close = useCallback(
    () => setState((prev) => ({ ...prev, isOpen: false })),
    [],
  );

  const actions = useMemo(
    () => ({ openCreate, openEdit, close }),
    [openCreate, openEdit, close],
  );

  return (
    <CategoryModalContext.Provider value={actions}>
      {children}
      <CategoryModal
        isOpen={state.isOpen}
        closeModal={close}
        categoryDefaultData={state.category}
      />
    </CategoryModalContext.Provider>
  );
};
