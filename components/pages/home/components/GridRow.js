import React from "react";
import {Card} from "./Card";
import {Row} from "react-bootstrap";

export function GridRow({row}) {
    return (
        <div className="d-flex justify-content-center">
            <Row className="w-auto d-flex justify-content-start gap-2">
                {row.map(({title, url}, index) => (
                    <Card url={url} title={title} key={index} />
                ))}
            </Row>
        </div>
    )
}