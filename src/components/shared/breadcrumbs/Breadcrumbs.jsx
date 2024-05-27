import { BreadcrumbLink, BreadcrumbsNav } from "@/components/shared/breadcrumbs/styled.js";
import { createSearchParams, generatePath, Link } from "react-router-dom";

const Breadcrumbs = ({ links }) =>
  !links ? null : (
    <BreadcrumbsNav data-testid="breadcrumbs">
      {links.map((item) => {
        const search = item.query && `?${createSearchParams(item.query)}`;
        const pathname = generatePath(item.url, item.params);

        return (
          <Link key={item.name} to={{ pathname, search }}>
            <BreadcrumbLink data-cy="breadcrumbs-link" data-testid="breadcrumbs-link">
              {item.name}
            </BreadcrumbLink>
          </Link>
        );
      })}
    </BreadcrumbsNav>
  );

export default Breadcrumbs;
