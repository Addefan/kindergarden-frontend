import styled, { css } from "styled-components";

export const ModalWindow = styled.div`
  width: 100%;
  height: 100%;
  white-space: pre-wrap;
  overflow: auto;
  background-color: rgba(0, 0, 0, 0.45);
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: 0.5s;
  z-index: 1;
  ${(props) =>
    props.active &&
    css`
      opacity: 1;
      pointer-events: all;
    `}
`;

export const ModalContent = styled.div`
  white-space: pre-wrap;
`;
