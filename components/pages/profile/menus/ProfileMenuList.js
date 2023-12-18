import React, { useEffect } from "react";
import { Table } from "react-bootstrap";
import { useMenus } from "../../../../hooks/state/menus";
import Loader from "../../../shared/atoms/Loader";

const ProfileMenuList = () => {
  const { fetchMenus, isMenusLoading, menus } = useMenus();

  useEffect(async () => {
    await fetchMenus({});
  }, []);

  return (
    <>
      <h1>Меню по дням</h1>
      {isMenusLoading ? (
        <Loader />
      ) : (
        <Table striped bordered hover className="w-auto">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Меню</th>
            </tr>
          </thead>
          <tbody>
            {menus.map((menu) => (
              <tr key={menu.id}>
                <td>{menu.date}</td>
                <td>
                  {menu.dishes.map((dish) => (
                    <div key={dish.id}>{dish.name}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
};

export default ProfileMenuList;
