import React from "react";
import {Container} from "react-bootstrap";
import {GridRow} from "./GridRow";

export function GridContainer({rows}) {
    return (
        <Container className="container d-flex flex-column justify-content-center gap-2">
            {rows.map((row, index) => (
                <GridRow row={row} key={index}/>
            ))}
        </Container>
    )
}