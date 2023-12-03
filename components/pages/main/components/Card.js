import React from "react";
import {NavigationCol} from "../styled";

export function Card({children}) {
    return (
        <NavigationCol className="primary d-flex flex-column align-items-center">
            {children}
        </NavigationCol>
    )
}