import React from "react";
import {TableCell} from "./TableCell";

export function TableRow({cells}) {
    return (
        <div className="d-flex justify-content-center">
            <div className="row d-flex justify-content-start gap-2">
                {cells.map((cell, index) => <TableCell title={cell.title} key={index} />)}
            </div>
        </div>
    )
}