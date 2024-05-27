import { useLoaderAndErrors } from "@/hooks/api.js";
import { getGroupsApi } from "@/api/state/groups.js";
import { useEffect, useState } from "react";
import Loader from "@/components/UI/loader/Loader.jsx";
import { Children, Group, GroupName, GroupWrapper } from "@/components/kids_groups/styled.js";
import { generatePath, Link } from "react-router-dom";
import { KID } from "@/router/index.jsx";

const KidsGroups = () => {
  const [groups, setGroups] = useState([]);
  const [getGroups, isGroupsLoading] = useLoaderAndErrors(getGroupsApi);

  useEffect(() => {
    (async () => {
      const data = await getGroups();
      setGroups(data);
    })();
  }, []);

  return (
    <GroupWrapper>
      {isGroupsLoading ?
        <Loader /> :
        groups.map(({ name, child_set }) => (
          <Group>
            <GroupName> {name} </GroupName>
            {child_set.map(({ first_name, last_name, id }, i) => (
              <Link to={generatePath(KID.path, { id })}>
                <Children>
                  {i + 1}. {first_name} {last_name}
                </Children>
              </Link>
            ))}
          </Group>
        ))
      }
    </GroupWrapper>
  );
};
export default KidsGroups;
