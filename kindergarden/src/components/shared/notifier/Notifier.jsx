import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Toast, ToastContainer } from "react-bootstrap";
import { StyledToast, Wrapper } from "@/components/shared/notifier/styled.js";
import { NotifierContext } from "@/contexts/NotifierContext.jsx";

const Notifier = () => {
  const { message, type, clearMessage } = useContext(NotifierContext);
  const [show, setShow] = useState(false);
  const [showingMessage, setShowingMmessage] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (message !== "") {
      setShow(true);
      setShowingMmessage(message);
    }
  }, [message, type]);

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
      document.addEventListener("click", handleOutsideClick);
    } else {
      document.removeEventListener("click", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [show, toggleDropdown]);

  if (type === "update")
    return (
      <Wrapper>
        <div id="liveAlertPlaceholder" className="alert alert-success alert-dismissible fade show" role="alert">
          {showingMessage}
          <button type="button" className="close" data-dismiss="alert" aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      </Wrapper>
    );

  return (
    <div ref={wrapperRef}>
      {show && (
        <ToastContainer style={{ "margin-top": "7%" }} position="top-center">
          <StyledToast animation>
            <Toast.Body>{showingMessage}</Toast.Body>
          </StyledToast>
        </ToastContainer>
      )}
    </div>
  );
};

export default Notifier;
