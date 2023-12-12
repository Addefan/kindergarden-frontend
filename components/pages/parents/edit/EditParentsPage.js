import React, { useState, useEffect } from "react";
import clsx from "clsx";
import { Router, Link } from "routes";

import { useParent } from "hooks/state/parent";
import { PARENTS_EDIT } from "config/routes";

import NotifierProvider from "contexts/NotifierContext";
import Notifier from "components/shared/atoms/Notifier";
import Header from "components/shared/moleculs/Header";
import Loader from "components/shared/atoms/Loader";
import EditParentForm from "./EditParentForm";

import { Title } from "./styled";

const parentsRoles = {
  MOTHER: "мать",
  FATHER: "отец",
};

const EditParentsPage = ({ query }) => {
  const [changing, setIsChanging] = useState(false);
  const { parent } = query;
  const [currentParent, setCurrentParent] = useState({});
  const userId = typeof window !== "undefined" ? window.localStorage.getItem("user_id") : "";

  const { parents, isLoading } = useParent({ id: userId });

  useEffect(() => {
    setIsChanging(true);
    const newParent = parents.find((item) => parent === item.role);
    setCurrentParent(newParent || {});
    setTimeout(async () => {
      // TODO убрать и протестировать, влияет ли это на что-то
      setIsChanging(false);
    }, 500);
  }, [parent, parents]);

  useEffect(() => {
    if (!parent)
      Router.push({
        pathname: PARENTS_EDIT.pattern,
        query: {
          parent: parentsRoles.MOTHER,
        },
      });
  }, [parent]);

  return (
    <>
      <NotifierProvider>
        <Header />
        <Notifier />
        <div className="container">
          <Title>Информация о родителях</Title>

          <ul className="nav nav-pills nav-justified mb-2">
            <li className="nav-item">
              <Link route={PARENTS_EDIT.name} params={{ parent: parentsRoles.MOTHER }}>
                <a
                  className={clsx(
                    "nav-link",
                    parent === parentsRoles.MOTHER && "active",
                    parent === parentsRoles.MOTHER && "primary"
                  )}
                  aria-current="page"
                >
                  Информация о матери
                </a>
              </Link>
            </li>
            <li className="nav-item">
              <Link route={PARENTS_EDIT.name} params={{ parent: parentsRoles.FATHER }}>
                <a
                  className={clsx(
                    "nav-link",
                    parent === parentsRoles.FATHER && "active",
                    parent === parentsRoles.FATHER && "primary"
                  )}
                >
                  Информация об отце
                </a>
              </Link>
            </li>
          </ul>
          {(isLoading || changing) && <Loader />}
          {!isLoading && !changing && <EditParentForm role={parent} parent={currentParent} />}
        </div>
      </NotifierProvider>
    </>
  );
};

export default EditParentsPage;
