import React from "react";
import Link from "next/link";

export function CardLink({children, url}) {
    return (
        <Link href={url}>
            <a className="w-auto px-0">
                {children}
            </a>
        </Link>
    )
}
