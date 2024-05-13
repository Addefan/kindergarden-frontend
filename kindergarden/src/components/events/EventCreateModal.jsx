import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import EventForm from "@/components/events/EventForm.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { createEventApi } from "@/api/action/events.js";

const EventCreateModal = ({ show, setShow, event, updateEvents }) => {
  const [createEvent, isEventCreatingLoading, isEventCreatingError] = useLoaderAndErrors(createEventApi);

  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const onSubmit = async (values) => {
    const createdEvent = await createEvent(values);
    if (!isEventCreatingError) {
      updateEvents(createdEvent);
      switchShow();
    }
  };

  return (
    <Modal centered show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Создание меропрятия</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {isEventCreatingError && <Alert variant="danger">Произошла ошибка</Alert>}
        {isEventCreatingLoading && <Loader />}
        <EventForm onSubmit={onSubmit} event={event} isLoading={isEventCreatingLoading} />
      </Modal.Body>
    </Modal>
  );
};

export default EventCreateModal;
