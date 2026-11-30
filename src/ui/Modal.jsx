import {
  createContext,
  use,
  useMemo,
  useCallback,
  useState,
  cloneElement,
} from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import styled from "styled-components";
import useOutsideClick from "../hooks/useOutsideClick";

const StyledModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 3.2rem 4rem;
  transition: all 0.5s;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;
  transition: all 0.5s;
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;
  position: absolute;
  top: 1.2rem;
  right: 1.9rem;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    /* Sometimes we need both */
    /* fill: var(--color-grey-500);
    stroke: var(--color-grey-500); */
    color: var(--color-grey-500);
  }
`;

/* const Modal = ({ children, onClose }) => {
  return createPortal(
    <Overlay onClick={onClose}>
      <StyledModal>
        <Button onClick={onClose}>
          <HiXMark />
        </Button>
        <div>{children}</div>
      </StyledModal>
    </Overlay>,
    document.body,
  );
};

export default Modal; */

const ModalContext = createContext();

export const Modal = ({ children }) => {
  const [openModal, setOpenModal] = useState(null);

  const close = useCallback(() => setOpenModal(null), []);

  const open = setOpenModal;

  const ModalContextValue = useMemo(() => {
    return {
      openModal,
      open,
      close,
    };
  }, [openModal, open, close]);

  return <ModalContext value={ModalContextValue}>{children}</ModalContext>;
};

export const useModal = () => {
  const contextValue = use(ModalContext);
  if (contextValue === undefined)
    throw new Error("ModalContext used outside of its Provider");
  return contextValue;
};

const Window = ({ children, name }) => {
  const { close, openModal } = useModal();

  const ref = useOutsideClick(openModal, close, true);

  if (openModal !== name) return null;

  return createPortal(
    <Overlay>
      <StyledModal ref={ref}>
        <Button onClick={close}>
          <HiXMark />
        </Button>
        <div>{cloneElement(children, { onCloseModal: close })}</div>
      </StyledModal>
    </Overlay>,
    document.body,
  );
};
const Open = ({ children, opens }) => {
  const { open } = useModal();

  return cloneElement(children, { onClick: () => open(opens) });
};

Modal.Window = Window;
Modal.Open = Open;

export default Modal;
