import React from 'react'
import {ModalWindow, ModalContent} from "./styled";

const Modal = ({active, setActive, children}) => {
  return (
     <ModalWindow active={active} onClick={() => setActive(false)}>
      <ModalContent active={active} onClick={e => e.stopPropagation()}>
        {children}
      </ModalContent>
     </ModalWindow>
  );
};

export default Modal;
