import React, { useState, useCallback, useEffect, useRef} from 'react';
import { Alert } from 'react-bootstrap';
import useAlert from 'hooks/alert';

const CustomAlert = () => {
    const { message, variant, clearMessage } = useAlert();
    const [show, setShow] = useState(false);
    const [showingMessage, setShowingMmessage] = useState('');
    const wrapperRef = useRef(null);

    useEffect(() => {
        if(message !== ''){
          setShow(true);
          setShowingMmessage(message);
        }
    }, [message, variant]);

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

    console.log(message, variant);
    return (
        <div ref={wrapperRef} style={{ position: 'absolute', transform: 'translateY(-100%)'}}>
        {show &&
            <Alert variant={variant}>
                <Alert.Heading>
                    {showingMessage}
                </Alert.Heading>
            </Alert>
        }
      </div>
      
    );
}

export default CustomAlert;