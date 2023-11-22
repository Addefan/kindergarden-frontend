import React from "react";

export function TableCell({title}) {
    return (
        <div className="primary d-flex flex-column align-items-center col-3"
             style={{height: "120px", width: "150px", boxSizing: "content-box"}}>
            <h5 className="my-auto text-center">
                {title}
            </h5>
        </div>
    )
}
