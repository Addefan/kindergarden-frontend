import React from "react";
import Modal from 'react-bootstrap/Modal';
const ModalConsultationInfo = ({children, ...props}) => {
    return (
        <Modal show={props.show} onHide={() => props.handleClose(false)}
               aria-labelledby="contained-modal-title-vcenter"
               size={props.size ? props.size : undefined}
               centered>
            <Modal.Header closeButton>
                <Modal.Title>{props.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body className="my-modal" style={{overflow: "auto", maxHeight: "580px"}}>
                {children.child1 ?? children}
            </Modal.Body>
            {children?.child2 &&
                <Modal.Footer className={`d-flex ${children?.child3 ? "justify-content-between" : "justify-content-start"}`}>
                    {children.child2}
                    {children?.child3}
                </Modal.Footer>
            }
        </Modal>
    )
}
export default ModalConsultationInfo