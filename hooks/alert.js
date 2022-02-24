import { useContext } from 'react';
import { AlertContext } from 'contexts/AlertContext';

const useAlert = () => {
    const { message, variant, setError, clearMessage } = useContext(AlertContext);
    return { message, variant, setError, clearMessage };
}

export default useAlert;