import React, { useEffect, useState } from "react";
import { Link } from "routes";
import { KID } from "config/routes";
import { SmallColumn, TableWrapper } from "./styled";

const Table = ({ attenders, searchChild, marks }) => {
  const [filterChildren, setFilterChildren] = useState(attenders);

  useEffect(() => {
    if (searchChild !== "") {
      // TODO переписать на filter
      const findChild = attenders.find(
        (child) => `${child.first_name} ${child.last_name}`.toLowerCase().indexOf(searchChild.toLowerCase()) !== -1
      );
      if (findChild) setFilterChildren([findChild]);
    } else {
      setFilterChildren(attenders);
    }
  }, [searchChild, attenders]);

  return (
    <TableWrapper>
      <table className="table table-light table-bordered">
        <thead>
          <tr>
            <th>№</th>
            <SmallColumn>Фамилия, имя ребенка</SmallColumn>
            <SmallColumn>Дата прохождения</SmallColumn>
            <SmallColumn>Оценка родителя</SmallColumn>
            <th>Комментарий родителя</th>
          </tr>
        </thead>

        <tbody>
          {filterChildren.map(({ id, first_name, last_name }, index) => {
            const mark = marks.find(({ child }) => child === id);

            return (
              <tr>
                <td>{index + 1}</td>
                <td className="table-name">
                  <Link route={KID.name} passHref params={{ id }} target="_blank">
                    <a style={{ color: "rgb(17, 85, 144)" }}>
                      {first_name} {last_name}
                    </a>
                  </Link>
                </td>
                <td className="table-name">не сдано</td>
                <td className="table-name"> {mark?.mark || ""} </td>
                <td className="table-name"> {mark?.commentary || ""} </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </TableWrapper>
  );
};

export default Table;
