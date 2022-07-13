import styled, { css } from 'styled-components'

export const ModalWindow = styled.div`
  height: 100vh;
  width: 100vw;
  background-color: rgba(0,0,0,0.45);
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
  ${props => props.active && css`
    opacity: 1;
    pointer-events: all;
  `}
`

export const ModalContent = styled.div`
  padding: 20px;
  border-radius: 12px;
  background-color: white;
  transform: scale(0.5);
  transition: 0.4s all;
  width: 50vw;
  ${props => props.active && css`
    transform: scale(1);
  `}
`
