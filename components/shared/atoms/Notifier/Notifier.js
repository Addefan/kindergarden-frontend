import React, { useCallback, useEffect, useRef, useState } from 'react';
import useNotifier from 'hooks/notifier'
import { Toast } from 'react-bootstrap';
import { StyledToast } from './styled';

const Notifier = () => {
  const { message, type, clearMessage } = useNotifier();
  const [show, setShow] = useState(false);
  const [showingMessage, setShowingMmessage] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    if(message !== ''){
      setShow(true);
      setShowingMmessage(message);
    }
  }, [message, type]);

  const toggleDropdown = useCallback(() => {
    setShow(!show);
    clearMessage();
  }, [show, clearMessage]);

  useEffect(() => {
    const handleOutsideClick = event => {
      if (wrapperRef.current && wrapperRef.current.contains(event.target)) {
        return;
      }
      toggleDropdown();
    };

    if (show) {
      document.addEventListener('click', handleOutsideClick);
    } else {
      document.removeEventListener('click', handleOutsideClick);
    }

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [show, toggleDropdown]);

  return (
    <div ref={wrapperRef}>
      {show &&
      <StyledToast animation>
        <Toast.Body>{showingMessage}</Toast.Body>
      </StyledToast>
      }
    </div>
  );
};

export default Notifier;