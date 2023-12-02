import React from 'react';
import {Spinner} from "react-bootstrap";

const Loader = () => (
    <div className="d-flex justify-content-center">
        <Spinner animation="border" style={{color: "#285d9c"}}/>
    </div>
);

export default Loader;
