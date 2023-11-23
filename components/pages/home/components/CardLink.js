import React from "react";
import Link from "next/link";
import {NavigationCol} from "../styled";
import {CardTitle} from "./CardTitle";

export function CardLink({children, url}) {
    return (
        <Link href={url}>
            <a className="w-auto px-0">
                {children}
            </a>
        </Link>
    )
}
