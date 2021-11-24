import styled from 'styled-components';
import { Toast } from 'react-bootstrap';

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
  
  @keyframes show{
    0%{ opacity:0; }
    100% { opacity:1; }
  }
`
