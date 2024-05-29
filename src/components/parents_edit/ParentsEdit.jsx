import { useContext, useEffect, useState } from "react";
import { Title } from "@/components/parents_edit/styled.js";
import clsx from "clsx";
import { createSearchParams, Link, useSearchParams } from "react-router-dom";
import AuthContext from "@/contexts/AuthContext.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getParentApi } from "@/api/state/parent.js";
import { PARENTS_EDIT } from "@/router/index.jsx";
import ParentEditForm from "@/components/parents_edit/ParentEditForm.jsx";

const parentsRoles = {
  MOTHER: "мать",
  FATHER: "отец",
};

const ParentsEdit = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const parent = searchParams.get("parent");

  const [changing, setIsChanging] = useState(false);
  const [currentParent, setCurrentParent] = useState({});
  const { profile } = useContext(AuthContext);
  const userId = profile?.id;

  const [parents, setParents] = useState([]);
  const [getParent, isParentLoading] = useLoaderAndErrors(getParentApi);
  useEffect(() => {
    (async () => {
      const response = await getParent({ id: userId });
      setParents(response);
    })();
  }, []);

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
    if (!parent) {
      setSearchParams({ parent: parentsRoles.MOTHER });
    }
  }, [parent]);

  return (
    <>
      <Title>Информация о родителях</Title>
      <ul className="nav nav-pills nav-justified mb-2">
        <li className="nav-item">
          <Link to={{ pathname: PARENTS_EDIT.path, search: `?${createSearchParams({ parent: parentsRoles.MOTHER })}` }}>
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
          <Link to={{ pathname: PARENTS_EDIT.path, search: `?${createSearchParams({ parent: parentsRoles.FATHER })}` }}>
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
      {(isParentLoading || changing) && <Loader />}
      {!isParentLoading && !changing && <ParentEditForm role={parent} parent={currentParent} />}
    </>
  );
};

export default ParentsEdit;
