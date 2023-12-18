import React from "react";
import Link from "next/link";

const CardLink = ({ children, url }) => (
  <Link href={url}>
    <a className="w-auto px-0">{children}</a>
  </Link>
);

export default CardLink;
