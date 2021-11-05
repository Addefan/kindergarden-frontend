import { useContext } from 'react';
import { NotifierContext } from 'contexts/NotifierContext';

const useNotifier = () => {
  const { message, type, setError, clearMessage } = useContext(NotifierContext);
  return { message, type, setError, clearMessage };
};

export default useNotifier;
