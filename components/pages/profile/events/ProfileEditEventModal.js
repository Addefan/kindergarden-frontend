import React from 'react';
import Modal from "react-bootstrap/Modal";
import Alert from "react-bootstrap/Alert";
import {Button} from "react-bootstrap";
import {useDeleteEvent, useUpdateEvent} from "../../../../hooks/action/events";
import EventForm from "./EventForm";
import Loader from "../../../shared/atoms/Loader";

const ProfileCreateEventModal = ({show, setShow, event, updateEvents}) => {
  const { updateEvent, isEventUpdatingLoading, isEventUpdatingError } = useUpdateEvent();
  const { deleteEvent, isEventDeletingLoading, isEventDeletingError } = useDeleteEvent();

  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const onSubmit = async (values) => {
    const createdEvent = await updateEvent(values);
    if (!isEventUpdatingError) {
      updateEvents(createdEvent);
      switchShow();
    }
  }

  const onDeleteClick = async () => {
    await deleteEvent(event);
    if (!isEventDeletingError) {
      updateEvents({id: event.id});
      switchShow();
    }
  }

  return (
    <Modal centered show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          Редактирование меропрятия
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        { isEventUpdatingError && <Alert variant="danger">Произошла ошибка при редактировании</Alert> }
        { isEventDeletingError && <Alert variant="danger">Произошла ошибка при удалении</Alert> }
        { isEventUpdatingLoading && <Loader /> }
        <EventForm className="mb-3" onSubmit={onSubmit} event={event} isLoading={isEventUpdatingLoading} />
        <Button variant="danger" type="submit" onClick={onDeleteClick} disabled={isEventDeletingLoading}>
          Удалить
        </Button>
      </Modal.Body>
    </Modal>
  );
};

export default ProfileCreateEventModal;