import styled from "styled-components";
import { Toast } from "react-bootstrap";

export const StyledToast = styled(Toast)`
  font-size: 1.1rem;
  padding: 0.9rem;
  display: block;
  width: 25rem;
  opacity: 0;
  transition: 1s;
  animation: show 2s;
  animation-fill-mode: forwards;
  animation-delay: 0s;

  @keyframes show {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
`;

export const Wrapper = styled.div`
  .alert {
    width: 40%;
    position: fixed;
    top: 5rem;
    right: 30%;
  }

  .close {
    background: transparent;
    border: none;
    top: 0;
    right: 0;
    position: absolute;
    font-size: 1.3rem;
  }
`;
