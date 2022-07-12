import React, { useState, useCallback, useEffect, useRef } from 'react';
import useAlert from 'hooks/alert';
import { Banner } from '../../moleculs/Banner/Banner';

const CustomAlert = () => {
  const { message, variant, clearMessage } = useAlert();
  const [show, setShow] = useState(false);
  const [showingMessage, setShowingMmessage] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (message !== '') {
      setShow(true);
      setShowingMmessage(message);
    }
  }, [message, variant]);

  const toggleDropdown = useCallback(() => {
    setShow(!show);
    clearMessage();
  }, [show, clearMessage]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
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
    <div ref={wrapperRef} style={{ position: 'absolute', transform: 'translateY(-100%)' }}>
      {show && (
        <Banner variant={variant}>
          <Banner.Heading>{showingMessage}</Banner.Heading>
        </Banner>
      )}
    </div>
  );
};

export default CustomAlert;
