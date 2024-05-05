import { BreadcrumbsNav, BreadcrumbLink } from "@/components/UI/breadcrumbs/styled.js";
import { Link } from "react-router-dom";

const Breadcrumbs = ({ links }) =>
  links ? (
    <BreadcrumbsNav data-testid="breadcrumbs">
      {links.map((item, i) => (
        <Link key={i} to={item.url} params={item.params}>
          <BreadcrumbLink data-cy="breadcrumbs-link" data-testid="breadcrumbs-link">
            {item.name}
          </BreadcrumbLink>
        </Link>
      ))}
    </BreadcrumbsNav>
  ) : null;

export default Breadcrumbs;
