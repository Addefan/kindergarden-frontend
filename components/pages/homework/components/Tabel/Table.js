import React, { useEffect, useState } from 'react';
import { Link } from 'routes';
import { KID } from 'config/routes';
import { SmallColumn, TableWrapper} from "./styled";

const Table = ({ data, searchChild, }) => {
  const { child_set } = data;
  const [filterChildren, setFilterChildren] = useState(child_set);

  useEffect(() => {
    if (searchChild !== '') {
      const findChild = child_set.find((child) => `${child.first_name} ${child.last_name}`.toLowerCase().indexOf(searchChild.toLowerCase()) !== -1);
      if (findChild) setFilterChildren([findChild]);
    } else {
      setFilterChildren(child_set);
    }
  }, [searchChild, child_set]);

  return (
    <TableWrapper>
      <table className="table table-light table-bordered">
        <thead>
          <tr>
            <th>№</th>
            <SmallColumn>Фамилия, имя ребенка</SmallColumn>
            <SmallColumn>Дата прохождения</SmallColumn>
            <SmallColumn>Оценка родителя</SmallColumn>
            <th >Комментарий родителя</th>
          </tr>
        </thead>

        <tbody>
          {filterChildren.map((child, index) => (
            <tr>
              <td>{index + 1}</td>
              <td className="table-name">
                <Link route={KID.name} passHref params={{ id: child.id }} target='_blank'>
                  <a rel="noreferrer" style={{ color: 'rgb(17, 85, 144)' }}>{child.first_name} {child.last_name}</a>
                </Link>
              </td>
              <td className="table-name">
                не сдано
              </td>
              <td className="table-name" />
              <td className="table-name" />
            </tr>
          ))}
          </tbody>
      </table>
    </TableWrapper>
  )
};

export default Table;