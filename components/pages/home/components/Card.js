import React from "react";
import Link from "next/link";
import {Col} from "react-bootstrap";
import {NavigationCol} from "../styled";

export function Card({title}) {
    return (
        <Link href="/profile">
            <a className="w-auto px-0">
                <NavigationCol className="primary d-flex flex-column align-items-center">
                    <h5 className="my-auto text-center">
                        {title}
                    </h5>
                </NavigationCol>
            </a>
        </Link>
    )
}
