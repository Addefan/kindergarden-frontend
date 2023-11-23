import React from "react";
import Link from "next/link";
import {NavigationCol} from "../styled";
import {CardTitle} from "./CardTitle";

export function Card({title, url}) {
    return (
        <Link href={url}>
            <a className="w-auto px-0">
                <NavigationCol className="primary d-flex flex-column align-items-center">
                    <CardTitle title={title}/>
                </NavigationCol>
            </a>
        </Link>
    )
}
