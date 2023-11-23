import React from "react";
import {TableRow} from "./TableRow";
import {Container} from "react-bootstrap";

export function TableContainer({rows}) {
    return (
        <Container className="container d-flex flex-column justify-content-center gap-2">
            {rows.map((row, index) => (
                <TableRow row={row} key={index}/>
            ))}
        </Container>
    )
}