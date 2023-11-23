import React from "react";
import {GridRow} from "./GridRow";
import {Container} from "react-bootstrap";

export function GridContainer({rows}) {
    return (
        <Container className="container d-flex flex-column justify-content-center gap-2">
            {rows.map((row, index) => (
                <GridRow row={row} key={index}/>
            ))}
        </Container>
    )
}