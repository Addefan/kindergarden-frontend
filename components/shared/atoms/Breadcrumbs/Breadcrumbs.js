import React from "react";
import { Link } from "routes";

import { BreadcrumbsNav, BreadcrumbLink } from "./styled";

const Breadcrumbs = ({ links }) =>
  links ? (
    <BreadcrumbsNav data-testid="breadcrumbs">
      {links.map((item, i) => (
        <Link key={i} passHref route={item.url} params={item.params}>
          <BreadcrumbLink data-cy="breadcrumbs-link" data-testid="breadcrumbs-link">
            {item.name}
          </BreadcrumbLink>
        </Link>
      ))}
    </BreadcrumbsNav>
  ) : null;

export default Breadcrumbs;
