import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { Link } from 'routes';

import { useGroups } from 'hooks/state/groups';
import { KID } from 'config/routes';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled'

import Loader from 'components/shared/atoms/Loader';
import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';

import { Children, Group, GroupName, GroupWrapper } from './styled';

const GroupsPage = () => {
  const { data, isLoading } = useGroups();

  return (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          <GroupWrapper>
            {isLoading ? <Loader /> :
              data.map(({ name, child_set }) => (
                  <Group>
                    <GroupName> {name} </GroupName>
                    {child_set.map(({ first_name, last_name, id }, i) => (
                      <Link passHref route={KID.name} params={{ id }}>
                        <Children> {i + 1}. {first_name} {last_name} </Children>
                      </Link>
                    ))}
                  </Group>
                ))
            }
          </GroupWrapper>
        </MainContent>
      </MainWrapper>
    </>
  );
}

export default withAuthSecurity(GroupsPage);