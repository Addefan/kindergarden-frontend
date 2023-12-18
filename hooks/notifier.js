import { useContext } from "react";
import { NotifierContext } from "contexts/NotifierContext";

const useNotifier = () => {
  const { message, type, setError, setSuccess, clearMessage, setSuccessUpdated } = useContext(NotifierContext);
  return { message, type, setError, setSuccess, clearMessage, setSuccessUpdated };
};

export default useNotifier;
