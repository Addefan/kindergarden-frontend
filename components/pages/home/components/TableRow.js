import React from "react";
import {TableCell} from "./TableCell";
import {Row} from "react-bootstrap";

export function TableRow({row}) {
    return (
        <div className="d-flex justify-content-center">
            <Row className="w-auto d-flex justify-content-start gap-2">
                {row.map(({title}, index) => (
                    <TableCell title={title} key={index} />
                ))}
            </Row>
        </div>
    )
}