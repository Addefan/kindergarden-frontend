import React from "react";
import {TableRow} from "./TableRow";

export function TableContainer({rows}) {
    return (
        <div className="container d-flex flex-column justify-content-center gap-2">
            {rows.map((row, index) => <TableRow cells={row} key={index}/>)}
        </div>
    )
}