import React, {useState} from 'react';
import Modal from 'react-bootstrap/Modal';
import {VbmappLink} from "../RightUserInfo/styled";

const Mod = ({element }) => {
    const [show, setShow] = useState(false);
  return (
      <div>
          <VbmappLink onClick={() => {setShow(true)}}> <h6> Посмотреть результат </h6> </VbmappLink>
          <>
              <Modal
                  scrollable
                  show={show}
                  onHide={() => setShow(false)}
                  size='xl'>
                  <Modal.Header closeButton>
                      <></>
                  </Modal.Header>
                  <Modal.Body>{element}</Modal.Body>
              </Modal>
          </>
      </div>)
};

export default Mod;
