import React from "react";
import Link from "next/link";
import {Col} from "react-bootstrap";
import styles from "../styles/styles.module.css";

export function TableCell({title}) {
    return (
        <Link href="/profile">
            <a className={`w-auto px-0 ${styles.navAnchor}`}>
                <Col className={"d-flex flex-column align-items-center " + styles.card}>
                    <h5 className="my-auto text-center text-white">
                        {title}
                    </h5>
                </Col>
            </a>
        </Link>
    )
}
