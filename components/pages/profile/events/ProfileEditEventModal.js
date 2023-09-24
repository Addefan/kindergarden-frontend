import React from 'react';
import Modal from "react-bootstrap/Modal";
import {useUpdateEvent} from "../../../../hooks/action/events";
import Alert from "react-bootstrap/Alert";
import EventForm from "./EventForm";
import Loader from "../../../shared/atoms/Loader";

const ProfileCreateEventModal = ({show, setShow, event, updateEvents}) => {
  const { updateEvent, isEventUpdatingLoading, isEventUpdatingError } = useUpdateEvent();

  const handleClose = () => setShow(false);
  const switchShow = () => setShow(!show);

  const onSubmit = async (values) => {
    const createdEvent = await updateEvent(values);
    if (!isEventUpdatingError) {
      updateEvents(createdEvent);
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
        { isEventUpdatingError && <Alert variant="danger">Произошла ошибка</Alert> }
        { isEventUpdatingLoading && <Loader /> }
        <EventForm onSubmit={onSubmit} event={event} isLoading={isEventUpdatingLoading} />
      </Modal.Body>
    </Modal>
  );
};

export default ProfileCreateEventModal;