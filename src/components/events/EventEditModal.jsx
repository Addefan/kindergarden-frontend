import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import { Button } from "react-bootstrap";
import EventForm from "@/components/events/EventForm.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { deleteEventApi, updateEventApi } from "@/api/action/events.js";

const EventEditModal = ({ show, setShow, event, updateEvents }) => {
  const [ updateEvent, isEventUpdatingLoading, isEventUpdatingError ] = useLoaderAndErrors(updateEventApi);
  const [ deleteEvent, isEventDeletingLoading, isEventDeletingError ] = useLoaderAndErrors(deleteEventApi);

  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const onSubmit = async (values) => {
    const createdEvent = await updateEvent(values);
    if (!isEventUpdatingError) {
      updateEvents(createdEvent);
      switchShow();
    }
  };

  const onDeleteClick = async () => {
    await deleteEvent(event);
    if (!isEventDeletingError) {
      updateEvents({ id: event.id });
      switchShow();
    }
  };

  return (
    <Modal centered show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Редактирование меропрятия</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {isEventUpdatingError && <Alert variant="danger">Произошла ошибка при редактировании</Alert>}
        {isEventDeletingError && <Alert variant="danger">Произошла ошибка при удалении</Alert>}
        {isEventUpdatingLoading && <Loader />}
        <EventForm className="mb-3" onSubmit={onSubmit} event={event} isLoading={isEventUpdatingLoading} />
        <Button variant="danger" type="submit" onClick={onDeleteClick} disabled={isEventDeletingLoading}>
          Удалить
        </Button>
      </Modal.Body>
    </Modal>
  );
};

export default EventEditModal;
