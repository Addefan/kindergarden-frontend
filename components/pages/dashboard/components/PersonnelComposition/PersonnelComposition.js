import React from "react";
import { Link } from "routes";
import { EMPLOYEES_DASHBOARD } from "config/routes";
import { Name, Count, ItemWrapper, PersonnelWrapper } from "./styled";

// TODO удалить, потмоу что закомментировано в другом месте
const personnel = [
  {
    name: "Сотрудники",
    count: 23,
    link: EMPLOYEES_DASHBOARD,
  },
  {
    name: "Исследователи",
    count: 11,
  },
  {
    name: "Специалисты",
    count: 9,
  },
  {
    name: "Волонтёры",
    count: 5,
  },
];

const PersonnelComposition = () => (
  <div>
    <PersonnelWrapper>
      {personnel.map(({ count, name, link }) =>
        link ? (
          <Link key={name} passHref route={link.pattern}>
            <ItemWrapper isLink={!!link}>
              <Count> {count} </Count>
              <Name> {name} </Name>
            </ItemWrapper>
          </Link>
        ) : (
          <ItemWrapper key={name} isLink={!!link}>
            <Count> {count} </Count>
            <Name> {name} </Name>
          </ItemWrapper>
        )
      )}
    </PersonnelWrapper>
  </div>
);

export default PersonnelComposition;
