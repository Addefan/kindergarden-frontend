import React, { createContext, useState } from 'react';

export const AlertContext = createContext({});

const AlertProvider = ({ children }) => {
    const [message, setMessage] = useState('');
    const [variant, setVariant] = useState('');

    const setError = errorMessage => {
        setMessage(errorMessage);
        setVariant('danger');
    };
    
    const clearMessage = () => {
        setMessage('');
        setVariant('');
    };

    const context ={
        message,
        variant,
        setError,
        clearMessage,
    }
    
      return <AlertContext.Provider value={context}>{children}</AlertContext.Provider>;
}

export default AlertProvider;